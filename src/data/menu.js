// Prices in BDT, from delivery app listings. Dam bodlate pare, publish korar age verify korun.
//   Default       : Pathao Food / foodpanda, Banani branch
//   other: true   : foodpanda, Bongshal (Kazi Alauddin Road) branch
//   from: true    : half/full ba onno size ache, dewa dam ta starting price dhora hoyeche
const item = (name, price, extra = {}) => ({ name, price, ...extra });

export const menu = [
  {
    id: 'biryani',
    label: 'Biryani & khichuri',
    items: [
      item('Mutton kacchi biryani', 235, { from: true }),
      item('Mutton kacchi biryani with kebab', 265, { from: true }),
      item('Mutton basmati kacchi biryani', 275, { from: true }),
      item('Kacchi extra meat', 190),
      item('Chicken biryani', 195, { from: true }),
      item('Chicken biryani with kebab', 225, { from: true }),
      item('Mutton tehari', 235, { from: true }),
      item('Beef tehari', 260, { other: true }),
      item('Mutton bhuna khichuri', 235, { from: true }),
      item('Mutton bhuna khichuri with kebab', 265, { from: true }),
    ],
  },
  {
    id: 'kebab',
    label: 'Kebab & grill',
    items: [
      item('Beef sheek kebab (1 skewer)', 140),
      item('Deshi chicken tikka', 260, { from: true }),
      item('Chicken tawa jhal fry', 240, { from: true }),
    ],
  },
  {
    id: 'curry',
    label: 'Meat curry',
    items: [
      item('Mutton leg roast (1 pc)', 390),
      item('Mutton kala bhuna', 190, { from: true }),
      item('Mutton chui jhal', 190, { from: true }),
      item('Mutton rezala', 190, { from: true }),
      item('Mutton aloo gosht', 190, { from: true }),
      item('Beef bhuna', 190, { other: true }),
      item('Chicken mosallam (half plate)', 185),
      item('Chicken roast (single)', 150),
      item('Chicken jhal fry (broiler)', 145, { from: true }),
      item('Deshi chicken jhal fry', 150),
    ],
  },
  {
    id: 'fish',
    label: 'Fish',
    items: [
      item('Rupchanda', 380),
      item('Prawn (half)', 280),
      item('Rui (big piece)', 250),
      item('Boal', 380, { other: true }),
      item('Ayer', 350, { other: true }),
    ],
  },
  {
    id: 'rice-bread',
    label: 'Rice, bread & sides',
    items: [
      item('Plain polao (per person)', 90),
      item('Plain rice (big)', 40),
      item('Special naan', 35),
      item('Special paratha', 35),
      item('Plain paratha', 15, { other: true }),
      item('Patla naan', 25, { other: true }),
      item('Masoor dal', 22, { from: true }),
      item('Mixed vegetable', 42),
      item('Chinese vegetable', 75, { from: true }),
      item('Egg omelette', 25, { other: true }),
    ],
  },
  {
    id: 'sweet-drinks',
    label: 'Dessert & drinks',
    items: [
      item('Faluda', 130),
      item('Firni', 35),
      item('Pudding', 70),
      item('Doi (small)', 70),
      item('Doi (1 kg)', 350),
      item('Sweet lassi', 80),
      item('Labang (1 litre)', 250),
      item('Malta juice', 160),
      item('Papaya juice (glass)', 80),
      item('Coffee', 75),
      item('Tea', 40),
    ],
  },
];

export const highlights = [
  { name: 'Mutton kacchi biryani', bn: 'খাসির কাচ্চি', price: 235, from: true, note: 'Rice and mutton cooked together. Add kebab or extra meat if you are hungry.' },
  { name: 'Mutton leg roast', bn: 'খাসির লেগ রোস্ট', price: 390, note: 'One whole piece. Goes well with special naan or plain polao.' },
  { name: 'Beef sheek kebab', bn: 'গরুর শিক কাবাব', price: 140, note: 'One skewer from the grill. Order it with paratha.' },
  { name: 'Faluda', bn: 'ফালুদা', price: 130, note: 'A cold, sweet finish after a heavy plate.' },
];
