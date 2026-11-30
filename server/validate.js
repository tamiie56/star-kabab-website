export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const fail = (message) => {
  throw new HttpError(400, message);
};

export function text(value, label, { max = 200, required = true } = {}) {
  const clean = typeof value === 'string' ? value.trim() : '';
  if (required && !clean) fail(`${label} is required.`);
  if (clean.length > max) fail(`${label} is too long.`);
  return clean;
}

export function mobile(value) {
  const digits = String(value ?? '').replace(/[\s-]/g, '').replace(/^\+?88/, '');
  if (!/^01[3-9]\d{8}$/.test(digits)) fail('Enter an 11 digit mobile number, like 01712345678.');
  return digits;
}

export function int(value, label, min, max) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) fail(`${label} must be between ${min} and ${max}.`);
  return n;
}

export function oneOf(value, label, options) {
  if (!options.includes(value)) fail(`Choose a valid ${label}.`);
  return value;
}

function photo(value) {
  const clean = text(value, 'Photo', { max: 300, required: false });
  const uploaded = /^\/uploads\/[\w-]+\.(jpg|png|webp)$/;
  const stock = /^https:\/\/images\.pexels\.com\/photos\/\d+\/[\w-]+\.jpe?g(\?[\w=&-]*)?$/;
  if (clean && !uploaded.test(clean) && !stock.test(clean)) fail('Upload the photo from the admin panel.');
  return clean;
}

function list(value, label, max) {
  if (!Array.isArray(value) || value.length > max) fail(`${label} is not valid.`);
  return value;
}

function unique(rows, label) {
  if (new Set(rows.map((r) => r.id)).size !== rows.length) fail(`${label} has a duplicate entry.`);
  return rows;
}

// Admin theke asha site data check kore, shudhu porichito field rakhe.
export function site(input, current) {
  const r = input?.restaurant ?? {};
  const opens = int(r.opens, 'Opening time', 0, 1439);
  const closes = int(r.closes, 'Closing time', 1, 1440);
  if (closes <= opens) fail('Closing time must be after opening time.');

  const menu = list(input.menu, 'Menu', 30).map((c) => ({
    id: text(c.id, 'Category id', { max: 60 }),
    label: text(c.label, 'Category name', { max: 60 }),
    items: list(c.items, 'Category items', 200).map((i) => ({
      id: text(i.id, 'Dish id', { max: 90 }),
      name: text(i.name, 'Dish name', { max: 90 }),
      nameBn: text(i.nameBn, 'Bangla name', { max: 90, required: false }),
      description: text(i.description, 'Description', { max: 240, required: false }),
      price: int(i.price, `Price of ${i.name || 'dish'}`, 1, 100000),
      from: Boolean(i.from),
      other: Boolean(i.other),
      available: Boolean(i.available),
      featured: Boolean(i.featured),
      photo: photo(i.photo),
    })),
  }));
  unique(menu.flatMap((c) => c.items), 'Menu');

  const branches = unique(
    list(input.branches, 'Branches', 60).map((b) => ({
      id: text(b.id, 'Branch id', { max: 90 }),
      area: text(b.area, 'Branch area', { max: 60 }),
      address: text(b.address, 'Branch address'),
      phone: text(b.phone, 'Branch phone', { max: 40, required: false }),
      oldPhone: text(b.oldPhone, 'Older phone', { max: 60, required: false }),
    })),
    'Branches',
  );

  const phone = text(r.phone, 'Phone', { max: 30 });
  const digits = phone.replace(/\D/g, '').replace(/^88/, '');
  const hour = (m) => {
    const h = Math.floor(m / 60) % 24;
    return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  };

  return {
    restaurant: {
      ...current.restaurant,
      address: text(r.address, 'Address'),
      phone,
      phoneLink: `+88${digits}`,
      opens,
      closes,
      hoursLabel: `${hour(opens)} to ${hour(closes)}`,
      heroPhoto: photo(r.heroPhoto),
    },
    menu,
    branches,
  };
}
