// Every photo used on the site. Replace the dummy ones with the temple's own photos.
// DUMMY IMAGES (free Unsplash photos) – replace with the temple's own photos before going live
export const unsplashImg = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
/** true while an item still has the drawn stand-in instead of a real photo */
export const isPlaceholder = src => !src || src.startsWith('https://placehold.co');
export const placeholderImg = (txt, w = 400) => `https://placehold.co/${w}x${w}/5f1712/f6c453?text=${encodeURIComponent(txt)}&font=playfair-display`;
// TEMPLE PHOTOS from the Google Maps listing, stored in public/images/temple (Google's own links stop working after
// a while). To change one, replace the file there, or add a new file and use its name below.
export const templeImg = name => `/images/temple/${name}.jpg`;
// Pictures of the kinds of pooja (made for the site, 1600×900), stored in public/images/pooja
export const productImg = name => `/images/products/${name}.webp`;
export const poojaImg = name => `/images/pooja/${name}.webp`;
export const IMG = {
  logo: '/assets/logo.webp', // round emblem, for small places
  logoFull: '/assets/logo-full.webp', // with the peedam's name around it, for white paper
  hero: [templeImg('murugan-darshan'), templeImg('gopuram'), templeImg('murugan-deepam')],
  temple: templeImg('gopuram'),
  about: [templeImg('murugan-alangaram'), templeImg('temple-street')],
  service: [unsplashImg('1685419368164-eb624c946062', 800), unsplashImg('1777732341528-782603ab6871', 800), unsplashImg('1772152609673-6be26114f76e', 800), unsplashImg('1635192592106-77a5aacbe1a3', 800), unsplashImg('1784802066180-98da8385542e', 800), unsplashImg('1605292356183-a77d0a9c9d1d', 800)],
  gallery: [templeImg('golden-vimanam'), templeImg('murugan-deepam'), templeImg('temple-exterior'), unsplashImg('1546722228-7baeca4bd0b3', 800), templeImg('temple-name-board')],
  team: ['Trustee', 'Trustee', 'Trustee', 'Trustee', 'Trustee'].map((t, i) => placeholderImg(t + ' ' + (i + 1))),
  donation: [templeImg('temple-exterior'), unsplashImg('1767324672758-d3958e80f6ea', 900)],
  yagna: unsplashImg('1630764883473-e8c2056f0589'),
  slider: ['/images/temple/varahi.webp' /* Varahi temple, Salem: made for the site, until there is a real photo */, templeImg('temple-name-board'), templeImg('golden-vimanam')],
  homam: poojaImg('homam'), deepam: poojaImg('deepam'), pradosham: poojaImg('pradosham'), kubera: poojaImg('kubera-lakshmi'), annadhanam: poojaImg('annadhanam'), darshan: poojaImg('darshan'), navagraha: poojaImg('navagraha'),
  // mood images used on the home page
  diyas: templeImg('murugan-darshan'), marigold: templeImg('murugan-deepam'), bell: templeImg('golden-vimanam'),
  hands: templeImg('mantra-wall'), shiva: templeImg('murugan-alangaram'), lamp: templeImg('murugan-darshan'),
  aarti: templeImg('murugan-deepam'), gopuramNight: templeImg('gopuram')
};
// Hospital & shop dummy images (Unsplash) – replace with Viralli's own photos
Object.assign(IMG, { physio: unsplashImg('1649751361457-01d3a696c7e6'), physio2: unsplashImg('1645005512968-0c1fe99f0093'), herbs: unsplashImg('1768729340731-85e386e62529'),
  oil: unsplashImg('1515377905703-c4788e51af15'), child: unsplashImg('1771765767087-ce71e4a7916a'), doctor: unsplashImg('1758691462123-8a17ae95d203'),
  rudraksha: unsplashImg('1622993361118-b6365d859ab6', 800), dhoop: unsplashImg('1762541115443-d83816da748c', 800) });

// Viralli Herbals Pharma
IMG.pharma = productImg('viralli-ghee');
