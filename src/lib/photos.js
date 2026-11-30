// Free stock photo (Pexels license). Egulo Star Kabab er nijer food er chobi NOY.
// Owner er ashol chobi pele ekhane ar admin panel e replace korun.
export const px = (id, width = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

// Home page er ghurnoman plate. Menu theke ei dish gulor photo, naam ar dam ashe.
export const heroDishIds = [
  'mutton-kacchi-biryani', 'beef-sheek-kebab-1-skewer', 'mutton-kala-bhuna', 'deshi-chicken-tikka', 'faluda',
];

export const sized = (url, width) => url.replace(/([?&]w=)\d+/, `$1${width}`);

export const categoryPhotos = {
  biryani: px(7394819),
  kebab: px(27668700),
  curry: px(9609846),
  'rice-bread': px(28674556),
  'sweet-drinks': px(18646641),
};

export const banners = {
  menu: px(37080266, 1600),
  reserve: px(28674556, 1600),
  branches: px(27668700, 1600),
  about: px(18215050, 1600),
  order: px(7394819, 1600),
  story: px(18215050, 1200),
  stats: px(37080266, 1920),
};

export const credits = [
  [36890236, 'mohamed9380'], [37080266, 'mohamed9380'], [37080242, 'mohamed9380'],
  [5695615, 'shouravsheikh'], [9609846, 'prabal'], [4224304, 'alleksana'],
  [7301037, 'mahsima'], [34616638, 'masuma-rahaman'], [30666774, 'nataliaolivera'],
  [35066811, 'miltonphotography'], [18646641, 'Pexels contributor'], [7394819, 'saveurssecretes'],
  [27668700, 'valeriya'], [28674556, 'kunal-lakhotia'], [18215050, 'yogendras31'],
];
