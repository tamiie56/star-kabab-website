import crypto from 'node:crypto';

// Online e demo mode (isDemo: true) hole customer er naam, phone, address save hoy na.
// Tracking er jonno phone number er shudhu hash rakha hoy.
export const isPrivateDemo = (site) => Boolean(process.env.VERCEL && site.restaurant.isDemo);

export const phoneKey = (phone) => crypto.createHash('sha256').update(`star-kabab:${phone}`).digest('hex');

export function protect(row, site) {
  if (!isPrivateDemo(site)) return row;
  return {
    ...row,
    name: 'Demo visitor',
    phone: '',
    phoneKey: phoneKey(row.phone),
    ...('address' in row && { address: row.address && 'Not stored in demo' }),
    note: '',
  };
}
