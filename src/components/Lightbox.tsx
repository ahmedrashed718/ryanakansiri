import { useEffect, useRef } from 'react'

export type LightboxItem = {
  title: string
  imageUrl: string
  issuer?: string
  year?: string
  description?: string
}

type LightboxProps = {
  isOpen: boolean
  onClose: () => void
  items: LightboxItem[]
  activeIndex: number
  onPrev: () => void
  onNext: () => void
}

export const Lightbox = ({ isOpen, onClose, items, activeIndex, onPrev, onNext }: LightboxProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const activeItem = items[activeIndex]

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
      if (event.key === 'ArrowLeft') {
        onPrev()
      }
      if (event.key === 'ArrowRight') {
        onNext()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose, onPrev, onNext])

  if (!isOpen || !activeItem) {
    return null
  }

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={activeItem.title}>
      <div className="lightbox__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="lightbox__content">
        <button
          ref={closeButtonRef}
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close gallery"
        >
          ×
        </button>
        <figure className="lightbox__figure">
          <img src={activeItem.imageUrl} alt={activeItem.title} loading="lazy" />
          <figcaption className="lightbox__caption">
            <h3>{activeItem.title}</h3>
            {(activeItem.issuer || activeItem.year) && (
              <p>
                {activeItem.issuer && <span className="lightbox__issuer">{activeItem.issuer}</span>}
                {activeItem.year && <span className="lightbox__year"> | {activeItem.year}</span>}
              </p>
            )}
            {activeItem.description && <p className="lightbox__description">{activeItem.description}</p>}
          </figcaption>
        </figure>
        {items.length > 1 && (
          <div className="lightbox__controls">
            <button type="button" onClick={onPrev} className="lightbox__nav" aria-label="Previous certificate">
              ‹
            </button>
            <span className="lightbox__counter">
              {activeIndex + 1} / {items.length}
            </span>
            <button type="button" onClick={onNext} className="lightbox__nav" aria-label="Next certificate">
              ›
            </button>
          </div>
        )}
      </div>
    </div>
  )
}


