import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { usePageMeta } from '../components/Layout.jsx'
import { Section, PageHeader, Placeholder } from '../components/ui.jsx'
import { FACILITIES } from '../data.js'
import './Facilities.css'

const FACILITY_IMAGES = {
  'Spacious and peaceful environment': [
    '/facilities/spacious%20and%20peaceful%20env.jpeg',
  ],
  'Qualified and experienced teachers': [
    '/facilities/qualified%20teachers.jpg',
  ],
  'Student-centred classrooms': [
    '/facilities/student%20centred%20classroom.jpeg',
  ],
  'Project-based learning': [
    '/facilities/project%20based%20learning.jpeg',
  ],
  'Music and dance': [
    '/facilities/music%20and%20dance.jpeg',
    '/facilities/music%20and%20dance.jpg',
    '/facilities/music%20and%20dance1.jpeg',
    '/facilities/music%20and%20dance2.jpeg',
    '/facilities/music%20and%20dance3.jpeg',
  ],
  'Art and craft': [
    '/facilities/art%20and%20craft.jpeg',
    '/facilities/art%20and%20craft1.jpeg',
  ],
  'Sports and physical activities': [
    '/facilities/sports%20and%20physical%20activ1.jpeg',
    '/facilities/sports%20and%20physical%20activ2.jpeg',
    '/facilities/sports%20and%20physical%20activ3.jpeg',
    '/facilities/sports%20and%20physical%20activ4.jpeg',
    '/facilities/sports%20and%20physical%20activ5.jpeg',
    '/facilities/sports%20and%20physical%20activ6.jpeg',
  ],
  'Co-curricular programmes': [
    '/facilities/co-curricular%20program.jpeg',
    '/facilities/co-curricular%20program1.jpeg',
    '/facilities/co-curricular%20program2.jpeg',
    '/facilities/co-curricular%20program3.jpeg',
  ],
  Library: ['/facilities/Library.png'],
}

function FacilityImages({ label, images }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [expandedImage, setExpandedImage] = useState(null)

  useEffect(() => {
    if (images.length < 2 || expandedImage) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % images.length)
    }, 3000)

    return () => window.clearInterval(intervalId)
  }, [images.length, expandedImage])

  const showRelativeImage = (direction) => {
    setActiveIndex((index) => (index + direction + images.length) % images.length)
  }

  useEffect(() => {
    if (!expandedImage) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setExpandedImage(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [expandedImage])

  return (
    <div className="facility-media" role="group" aria-label={`${label} photos`}>
      <div className="facility-media-frame">
        <button
          type="button"
          className="facility-image-open"
          aria-label={`View full-size ${label} photo ${activeIndex + 1}`}
          onClick={() => setExpandedImage(images[activeIndex])}
        >
          <img
            key={images[activeIndex]}
            src={images[activeIndex]}
            alt={`${label} photo ${activeIndex + 1}`}
            className={images.length > 1 ? 'facility-media-image facility-media-image-transition' : 'facility-media-image'}
            loading="lazy"
          />
        </button>
        {images.length > 1 && (
          <>
            <button
              type="button"
              className="facility-slider-control facility-slider-control-previous"
              aria-label={`Previous ${label.toLowerCase()} photo`}
              onClick={() => showRelativeImage(-1)}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="facility-slider-control facility-slider-control-next"
              aria-label={`Next ${label.toLowerCase()} photo`}
              onClick={() => showRelativeImage(1)}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
        {images.length > 1 && (
          <div className="facility-slider-dots" role="group" aria-label={`${label} image selector`}>
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                className="facility-slider-dot"
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        )}
      </div>
      {expandedImage && (
        <div
          className="facility-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${label} full-size photo`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setExpandedImage(null)
          }}
        >
          <button
            type="button"
            className="facility-lightbox-close"
            aria-label="Close full-size photo"
            autoFocus
            onClick={() => setExpandedImage(null)}
          >
            <X size={24} aria-hidden="true" />
          </button>
          <img className="facility-lightbox-image" src={expandedImage} alt={`${label} full-size photo`} />
        </div>
      )}
    </div>
  )
}

export default function Facilities() {
  usePageMeta('Facilities', 'Learning environment, teachers and activities at REED Model Secondary School.')
  return (
    <>
      <PageHeader title="Facilities" text="What makes learning at REED comfortable and engaging." showAccentBorder={false} />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map(([t, d]) => (
            <div key={t} className="card facility-card">
              {FACILITY_IMAGES[t] ? <FacilityImages label={t} images={FACILITY_IMAGES[t]} /> : <Placeholder label={t} />}
              <h3 className="mt-3">{t}</h3>
              <p className="m-0 text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
