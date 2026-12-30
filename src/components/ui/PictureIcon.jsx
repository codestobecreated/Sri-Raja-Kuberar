/** The temple's own gold icons, made for this site: public/images/icons/<name>.webp, 128 × 128. For 40px and larger; small signs use <Icon>. */
export const PictureIcon = ({ name, className = 'w-12 h-12' }) => (
  // eslint-disable-next-line @next/next/no-img-element -- tiny, already in its final size
  <img src={`/images/icons/${name}.webp`} alt="" width="128" height="128" decoding="async" draggable="false" className={`shrink-0 ${className}`} />
);
