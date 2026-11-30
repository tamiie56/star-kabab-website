import { useEffect, useState } from 'react';

// Photo load na hole bhanga icon er bodole shudhu background dekhay.
export default function Photo({ src, alt = '', className = '', ...props }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) return <span className={`photo-empty ${className}`} aria-hidden="true" />;
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} {...props} />;
}
