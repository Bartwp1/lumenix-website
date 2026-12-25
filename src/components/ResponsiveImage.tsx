import { useEffect, useRef, useState } from 'react'

type ResponsiveImageProps = {
  name: 'gallery-port' | 'gallery-line' | 'gallery-3pl'
  alt: string
  className?: string
  eager?: boolean
  sizes?: string
}

export default function ResponsiveImage({
  name,
  alt,
  className = '',
  eager = false,
  sizes = '(max-width: 768px) 100vw, 60vw',
}: ResponsiveImageProps) {
  const image = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)
  const small = `/images/${name}-640.webp`
  const large = `/images/${name}-1200.webp`

  useEffect(() => {
    if (image.current?.complete) setLoaded(true)
  }, [])

  return (
    <span
      className={`responsive-image${loaded ? ' is-loaded' : ''} ${className}`}
      style={{ backgroundImage: `url(${small})` }}
    >
      <img
        ref={image}
        src={large}
        srcSet={`${small} 640w, ${large} 1200w`}
        sizes={sizes}
        alt={alt}
        width="1200"
        height="800"
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    </span>
  )
}
