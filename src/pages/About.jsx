import { Check, Lightbulb, BadgeCheck, Laptop, UserRound, Eye, Target } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { usePageMeta } from '../components/Layout.jsx'
import { Section, PageHeader, Placeholder, IconCard } from '../components/ui.jsx'
import { OBJECTIVES } from '../data.js'

const ABOUT_PHOTOS = [
  { src: '/aboutus/aboutus1.jpeg', alt: 'REED students and their teacher' },
  { src: '/aboutus/aboutus2.jpeg', alt: 'A class of REED students with their teacher' },
  { src: '/aboutus/aboutus3.jpeg', alt: 'REED students learning together' },
  { src: '/aboutus/aboutus4.jpeg', alt: 'Young REED students with their teacher' },
  { src: '/aboutus/abooutus5.jpeg', alt: 'Young REED students with their teacher' },
  { src: '/aboutus/aboutus6.jpeg', alt: 'REED students celebrating graduation' },
  { src: '/aboutus/aboutus%20.jpeg', alt: 'REED students gathered for a class photo' },
]

const BOARD_MEMBERS = [
  { name: 'Mach Raj Maharjan', post: 'Chairman', image: '/board%20members/mach%20raj%20maharjan.jpeg' },
  { name: 'Dhurba Raj Nepal', post: 'Director', image: '/board%20members/dhuraba%20raj%20nepal.jpeg' },
  { name: 'Er. Laxman Devkota', post: 'Director', image: '/board%20members/Er.%20Laxman%20devkota.jpeg' },
  { name: 'Shiva Bahadur Khadka', post: 'Director', image: '/board%20members/shiva%20bahadur%20khadka.jpeg' },
  { name: 'Maheswor Sharma', post: 'Director', image: '/board%20members/maheswor%20sharma.jpeg' },
  { name: 'Harihar Nepal', post: 'Director', image: '/board%20members/harihar%20nepal.jpeg' },
  { name: 'Bal Bahadur Dura', post: 'Director', image: '/board%20members/bal%20bahadur%20dura.jpeg' },
  { name: 'Pramila Adhikari', post: 'Director', image: '/board%20members/pramila%20adhikari.jpeg' },
  { name: 'Thir Lal Pandey', post: 'Director / Academic Advisor', image: '/board%20members/thir%20lal%20pandey.jpeg' },
]

const SCHOOL_LEADERS = [
  { name: 'Narendra Dhami', post: 'Principal', image: '/board%20members/Principal.jpeg' },
  { name: 'Er. Madhav Devkota', post: 'Secondary Coordinator', image: null },
  { name: 'Abina Rijal', post: 'ECD Coordinator', image: '/board%20members/Abina%20RIjal.jpeg' },
]

function AboutPhotoBook() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [turningTo, setTurningTo] = useState(null)
  const nextIndex = turningTo ?? (activeIndex + 1) % ABOUT_PHOTOS.length

  useEffect(() => {
    if (turningTo === null) return undefined

    const timeout = window.setTimeout(() => {
      setActiveIndex(turningTo)
      setTurningTo(null)
    }, 760)

    return () => window.clearTimeout(timeout)
  }, [turningTo])

  useEffect(() => {
    if (turningTo !== null || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const interval = window.setInterval(() => {
      setTurningTo((activeIndex + 1) % ABOUT_PHOTOS.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [activeIndex, turningTo])

  return (
    <div className="about-photo-book">
      <div className="about-photo-book-stage" aria-live="polite">
        <img
          src={ABOUT_PHOTOS[nextIndex].src}
          alt=""
          className="about-photo-book-image about-photo-book-back"
        />
        <img
          key={activeIndex}
          src={ABOUT_PHOTOS[activeIndex].src}
          alt={ABOUT_PHOTOS[activeIndex].alt}
          className={`about-photo-book-image about-photo-book-front${turningTo !== null ? ' is-turning' : ''}`}
        />
      </div>
    </div>
  )
}

export default function About() {
  usePageMeta('About Us', 'Discover REED Model Secondary School, the best school in Nagarjun Municipality serving Swoyambhu and Thulobharyang, Kathmandu.')
  const visionCardRef = useRef(null)
  const missionCardRef = useRef(null)
  const valuesGridRef = useRef(null)

  useEffect(() => {
    const cards = [visionCardRef.current, missionCardRef.current].filter(Boolean)
    const valueCards = valuesGridRef.current
      ? Array.from(valuesGridRef.current.children)
      : []
    const animatedCards = [...cards, ...valueCards]
    if (!animatedCards.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          } else {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    animatedCards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageHeader title="About Us" text="Who we are and what we believe in." showAccentBorder={false} backgroundClass="bg-[#e8edf6]" />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2>About REED Model Secondary School</h2>
            <p className="text-justify">REED (Research in Educational Development) Model Secondary School was established in 1998 A.D. (2054 B.S.) as a private educational institution in Swoyambhu, Kathmandu, Nepal. The school is affiliated with the National Examinations Board (NEB) and approved by the Ministry of Education.</p>
            <p className="text-justify">Proud to be the best school in Nagarjun Municipality, REED serves students and families from Swoyambhu and Thulobharyang with education from Nursery through Grade 12 and higher education programmes.</p>
            <p className="text-justify">The school is the result of the dedicated efforts of experienced, qualified and eminent education professionals and academic leaders. It is a co-educational institution focused on academic excellence, practical learning and the overall development of students.</p>
            <p className="text-justify">REED provides education from Nursery to Grade 12 in a welcoming and disciplined academic environment. With experienced teachers, suitable infrastructure and modern teaching methods, it aims to make learning engaging, practical and meaningful.</p>
            <p className="text-justify">Co-curricular and extracurricular activities help students develop creativity, confidence, teamwork and independent thinking.</p>
          </div>
          <AboutPhotoBook />
        </div>
      </Section>
      <Section alt id="vision">
        <div className="vision-mission-banner grid gap-5 md:grid-cols-2">
          <article ref={visionCardRef} className="about-hover-card vision-mission-card vision-mission-vision">
            <span className="vision-mission-icon"><Eye size={24} strokeWidth={2} aria-hidden="true" /></span>
            <span className="vision-mission-eyebrow">Our direction</span>
            <h2>Our Vision</h2>
            <p>To nurture creative, confident and responsible learners through quality education, practical experiences and an environment that encourages independent thinking.</p>
          </article>
          <article ref={missionCardRef} className="about-hover-card vision-mission-card vision-mission-mission">
            <span className="vision-mission-icon"><Target size={24} strokeWidth={2} aria-hidden="true" /></span>
            <span className="vision-mission-eyebrow">Our commitment</span>
            <h2>Our Mission</h2>
            <p>To provide accessible, student-centred education that combines academic excellence, practical learning, discipline and extracurricular activities while supporting the individual potential of every student.</p>
          </article>
        </div>
      </Section>
      <Section id="values">
        <h2>Our Values</h2>
        <div ref={valuesGridRef} className="grid gap-4 md:grid-cols-3">
          <IconCard icon={Lightbulb} title="Practical education" text="Fosters creativity and independent learning." className="about-hover-card values-rise-card" />
          <IconCard icon={BadgeCheck} title="Quality with attention" text="Quality-focused education with individual attention." className="about-hover-card values-rise-card" />
          <IconCard icon={Laptop} title="Infrastructure and technology" text="Appropriate infrastructure and technology for effective teaching and learning." className="about-hover-card values-rise-card" />
        </div>
        <div className="mt-14">
          <h2>Board Members</h2>
          <div className="board-members-backdrop">
            <div className="mb-6 flex justify-center">
              {BOARD_MEMBERS.filter((member) => member.post === 'Chairman').map((member) => (
                <article key={member.name} className="board-member-card board-member-card-featured">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="board-member-chairman-photo"
                  />
                  <div className="board-member-info">
                    <h3>{member.name}</h3>
                    <p>{member.post}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {BOARD_MEMBERS.filter((member) => member.post !== 'Chairman').map((member) => (
                <article key={member.name} className="board-member-card">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="board-member-photo-image" loading="lazy" />
                  ) : (
                    <div className="board-member-photo" role="img" aria-label={`Photo placeholder for ${member.name}`}>
                      <UserRound size={54} strokeWidth={1.4} aria-hidden="true" />
                      <span>Photo</span>
                    </div>
                  )}
                  <div className="board-member-info">
                    <h3>{member.name}</h3>
                    <p>{member.post}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-14">
          <h2>School Leadership</h2>
          <div className="board-members-backdrop">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 school-leaders-grid">
              {SCHOOL_LEADERS.map((leader) => (
                <article key={leader.name} className="board-member-card">
                  {leader.image ? (
                    <img src={leader.image} alt={leader.name} className="board-member-photo-image" loading="lazy" />
                  ) : (
                    <div className="board-member-photo" role="img" aria-label={`Photo placeholder for ${leader.name}`}>
                      <UserRound size={54} strokeWidth={1.4} aria-hidden="true" />
                      <span>Photo</span>
                    </div>
                  )}
                  <div className="board-member-info">
                    <h3>{leader.name}</h3>
                    <p>{leader.post}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <h2 className="mt-10">Our Objectives</h2>
        <ul className="gap-x-9 md:columns-2">
          {OBJECTIVES.map((o) => <li key={o} className="flex gap-2 py-1.5"><Check className="mt-1 flex-none text-leaf" size={16} aria-hidden="true" />{o}</li>)}
        </ul>
      </Section>
    </>
  )
}

