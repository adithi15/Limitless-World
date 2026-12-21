import { useState } from 'react'
import { FiImage } from 'react-icons/fi'

// Chhota (sm) version: /images/goa/04.webp -> /images/goa/sm/04.webp
export const smallSrc = (src) =>
  src && /\.webp$/.test(src) && !src.includes('/sm/') ? src.replace(/\/([^/]+)\.webp$/, '/sm/$1.webp') : src

// Image hai to image dikhata hai (lazy load + fade-in), warna blank placeholder.
// small = card / thumbnail ke liye halki image use karo.
export default function ImageBox({ src, alt = '', className = '', style, small = false, eager = false }) {
  const [loaded, setLoaded] = useState(false)
  if (src) {
    return (
      <img
        src={small ? smallSrc(src) : src}
        alt={alt}
        className={`img-box ${loaded ? 'is-loaded' : 'is-loading'} ${className}`}
        style={style}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    )
  }
  return (
    <div className={`img-box img-placeholder ${className}`} style={style} role="img" aria-label={alt || 'Image'}>
      <FiImage />
    </div>
  )
}
