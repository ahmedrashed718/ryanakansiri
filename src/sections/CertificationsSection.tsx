import { useMemo, useRef, useState } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { Lightbox } from '../components/Lightbox'
import type { LightboxItem } from '../components/Lightbox'
import { portfolioContent } from '../data/portfolio'

export const CertificationsSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const thumbnailsRef = useRef<Array<HTMLButtonElement | null>>([])

  const galleryItems = useMemo<LightboxItem[]>(() => {
    return portfolioContent.certifications.map(({ title, imageUrl, issuer, year, description }) => ({
      title,
      imageUrl,
      issuer,
      year,
      description,
    }))
  }, [])

  const handleOpen = (index: number) => {
    setActiveIndex(index)
  }

  const handleClose = () => {
    setActiveIndex((prev) => {
      if (prev !== null) {
        thumbnailsRef.current[prev]?.focus()
      }
      return null
    })
  }

  const handlePrev = () => {
    if (activeIndex === null || galleryItems.length === 0) return
    setActiveIndex((prev) => {
      if (prev === null) return prev
      return (prev - 1 + galleryItems.length) % galleryItems.length
    })
  }

  const handleNext = () => {
    if (activeIndex === null || galleryItems.length === 0) return
    setActiveIndex((prev) => {
      if (prev === null) return prev
      return (prev + 1) % galleryItems.length
    })
  }

  return (
    <section
      id="certifications"
      className="section certifications"
      aria-labelledby="certifications-title"
      data-animate="certifications"
    >
      <div className="section__inner">
        <SectionHeading
          eyebrow="Certifications & Courses"
          title="Professional Credentials"
          id="certifications-title"
          description="Select any certification to preview the full credential, issuer details, and key learning outcomes."
        />
        <div className="certifications__grid">
          {portfolioContent.certifications.map((certification, index) => (
            <article key={certification.id} className="certifications__card">
              <button
                type="button"
                className="certifications__preview"
                ref={(element) => {
                  thumbnailsRef.current[index] = element
                }}
                aria-label={`View certificate ${certification.title}`}
                title={`View certificate ${certification.title}`}
                onClick={() => handleOpen(index)}
              >
                <img src={certification.imageUrl} alt={certification.title} loading="lazy" />
              </button>
              <div className="certifications__meta">
                <h3>{certification.title}</h3>
                <p className="certifications__issuer">{certification.issuer}</p>
                <span className="certifications__year">{certification.year}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Lightbox
        isOpen={activeIndex !== null}
        onClose={handleClose}
        items={galleryItems}
        activeIndex={activeIndex ?? 0}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  )
}


