import { FiImage } from 'react-icons/fi'

// Image hai to image dikhata hai, warna blank placeholder.
export default function ImageBox({ src, alt = '', className = '', style }) {
  if (src) {
    return <img src={src} alt={alt} className={`img-box ${className}`} style={style} />
  }
  return (
    <div className={`img-box img-placeholder ${className}`} style={style} aria-label={alt}>
      <FiImage />
    </div>
  )
}
