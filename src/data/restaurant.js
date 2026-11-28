// Restaurant er basic info. Ekhane change korle puro website e update hobe.
// Sources: dhakaeats.com (phone, hours, rating, services), en.wikipedia.org (1965, award)
export const restaurant = {
  name: 'Star Kabab & Restaurant',
  nameBn: 'স্টার কাবাব অ্যান্ড রেস্টুরেন্ট',
  established: 1965,
  origin: 'Thatari Bazar, Dhaka',
  address: 'House 15, Road 17, Block C, Banani, Dhaka 1213',
  phone: '01795-201347',
  phoneLink: '+8801795201347',
  // Minutes from midnight, Dhaka time. Same hours all seven days.
  opens: 6 * 60 + 30,
  closes: 23 * 60 + 30,
  hoursLabel: '6:30 am to 11:30 pm',
  rating: { score: 4.3, count: 635, source: 'Google rating, as listed on DhakaEats' },
  services: ['Dine-in', 'Takeaway', 'Delivery', 'Reservations'],
  meals: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
  payments: ['Credit card', 'Debit card', 'Contactless mobile payment'],
  extras: ['Family friendly', 'Group dining', 'Washroom', 'Free street parking'],
  mapUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJe9cwVADHVTcR_pSm7WDXhwk',
  facebookUrl: 'https://www.facebook.com/starkababofficial/',
  // Official website hisebe client approve korle eta false kore din.
  isDemo: true,
};
