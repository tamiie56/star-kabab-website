// Free stock video loops from Mixkit (Mixkit license). Egulo Star Kabab er nijer video NOY.
// Prothome 720p, na pele 360p chole.
const files = {
  skewers: [31741, 'Meat skewers grilling on a grill'],
  grill: [4678, 'Chef cooking on a large grill'],
  street: [31348, 'Grilling meat on the street'],
  flames: [2777, 'Flames burning inside a grill'],
  frying: [46663, 'Close up of a frying piece of meat'],
  roast: [2993, 'Meat roasting on a grill'],
  brazier: [6969, 'Carbon chunks and flames burning in the brazier'],
  // Footer er ranna video. Mixkit e asol biryani clip pailam na, tai pot e ranna er clip ekhane stand-in.
  // Nijer biryani video thakle public/videos/biryani.mp4 e rekhe 29953 er jaygay '/videos/biryani.mp4' likhe din.
  biryani: [29953, 'Woman preparing a soup in her kitchen'],
};

export const videoCredits = Object.values(files);

export const videoSources = (name) => {
  const [id] = files[name];
  if (typeof id === 'string') return [id];
  return ['720', '360'].map((size) => `https://assets.mixkit.co/videos/${id}/${id}-${size}.mp4`);
};

// Prottek video ekbar-i toiri hoy ar page theke page e same element use hoy,
// tai notun page e gele abar download hoy na ar video sathe sathe chole.
const cache = new Map();

// slot dile (jemon footer) ekoi video file er alada element hoy, tai header er video nor-e na.
// Browser HTTP cache e same file thake, tai notun kore download hoy na.
export function getVideo(name, slot = '') {
  const key = slot ? `${name}:${slot}` : name;
  if (!cache.has(key)) {
    const video = document.createElement('video');
    video.className = 'title-video';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = slot ? 'none' : 'auto';
    video.tabIndex = -1;
    video.setAttribute('aria-hidden', 'true');
    for (const src of videoSources(name)) {
      const source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      video.append(source);
    }
    video.addEventListener('playing', () => { video.dataset.playing = ''; });
    cache.set(key, video);
  }
  return cache.get(key);
}

// Baki video gulo bhitore bhitore ekta ekta kore load kore rakhe (slow bar data saver e kore na).
export function prewarm() {
  const net = navigator.connection;
  if (net?.saveData || (net?.effectiveType && net.effectiveType !== '4g')) return;
  const queue = Object.keys(files);
  const next = () => {
    const name = queue.shift();
    if (!name) return;
    const video = getVideo(name);
    const done = () => { clearTimeout(timer); video.removeEventListener('canplaythrough', done); next(); };
    const timer = setTimeout(done, 10000);
    if (video.readyState >= 4) done();
    else { video.addEventListener('canplaythrough', done); video.load(); }
  };
  next();
}
