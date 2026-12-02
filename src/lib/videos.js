// Free stock video loops from Mixkit (Mixkit license). Egulo Star Kabab er nijer video NOY.
// Prothome 720p, na pele 360p chole.
const files = {
  skewers: [31741, 'Meat skewers grilling on a grill'],
  grill: [4678, 'Chef cooking on a large grill'],
  street: [31348, 'Grilling meat on the street'],
  flames: [2777, 'Flames burning inside a grill'],
  frying: [46663, 'Close up of a frying piece of meat'],
  roast: [2993, 'Meat roasting on a grill'],
};

export const videoCredits = Object.values(files);

export const videoSources = (name) => {
  const [id] = files[name];
  return ['720', '360'].map((size) => `https://assets.mixkit.co/videos/${id}/${id}-${size}.mp4`);
};
