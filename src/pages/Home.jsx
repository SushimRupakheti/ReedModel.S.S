import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Building2, GraduationCap, ClipboardCheck, Users, UserCheck, Target, Wrench, Ruler, Award, Wallet, Palette, Sprout, Trophy, Music, Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { usePageMeta } from '../components/Layout.jsx'
import { Button, Section, IconCard } from '../components/ui.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { ContactInfo, MapEmbed } from '../components/ContactBlock.jsx'
import { contactFields } from '../components/forms.js'

const quick = [
  [Building2, 'Established', '1998 A.D. (2054 B.S.)', 'border-t-brand', 'bg-blue-50 text-brand'],
  [GraduationCap, 'Education', "Playgroup to Master's Level", 'border-t-accent', 'bg-orange-50 text-accent'],
  [ClipboardCheck, 'Affiliation', 'National Examinations Board (NEB)', 'border-t-brand', 'bg-blue-50 text-brand'],
  [Users, 'Institution', 'Co-educational', 'border-t-accent', 'bg-orange-50 text-accent'],
]
const why = [
  [UserCheck, 'Experienced Teachers'], [Target, 'Student-Centred Learning'], [Wrench, 'Practical Education'], [Ruler, 'Academic Discipline'],
  [Award, 'Scholarships'], [Wallet, 'Affordable Fee Structure'], [Palette, 'Creative Activities'], [Sprout, 'Holistic Development'],
]
const schoolSlides = [
  ['/sliders/img1.jpg', 'REED students building a robotics project'],
  ['/sliders/img2.jpg', 'A student working on a robotics project'],
  ['/sliders/IMG_0523.jpeg', 'REED computer laboratory'],
]

function SchoolImageSlider() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % schoolSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [paused])

  function showSlide(offset) {
    setActiveSlide((current) => (current + offset + schoolSlides.length) % schoolSlides.length)
  }

  return (
    <div
      id="school-slider"
      className="relative min-h-[300px] overflow-hidden bg-navy md:min-h-[420px]"
      role="region"
      aria-label="Scenes from REED Model Secondary School"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {schoolSlides.map(([src, alt], index) => (
        <img
          key={src}
          src={src}
          alt={alt}
          aria-hidden={index !== activeSlide}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === activeSlide ? 'opacity-100' : 'opacity-0'}`}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-navy/10" aria-hidden="true" />
      <button
        type="button"
        onClick={() => showSlide(-1)}
        aria-label="Show previous image"
        className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-white"
      >
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => showSlide(1)}
        aria-label="Show next image"
        className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-white"
      >
        <ChevronRight size={22} aria-hidden="true" />
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {schoolSlides.map(([src], index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Show image ${index + 1} of ${schoolSlides.length}`}
            aria-current={index === activeSlide ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all ${index === activeSlide ? 'w-7 bg-white' : 'w-2.5 bg-white/60 hover:bg-white/90'}`}
          />
        ))}
      </div>
    </div>
  )
}

function SchoolStorySection() {
  return (
    <Section alt className="!py-10">
      <div className="grid overflow-hidden rounded-xl border border-line bg-white shadow-[0_14px_38px_rgba(18,40,90,0.10)] lg:grid-cols-2">
        <div className="flex min-h-[300px] items-center p-8 sm:p-12">
          <div className="max-w-xl">
            <h2 className="!mb-4 !text-2xl md:!text-3xl">Our Story &amp; Mission</h2>
            <p className="mb-3 text-sm leading-7 text-slate-600 sm:text-base">
              Established in 1998 A.D., REED Model Secondary School &amp; College is a co-educational institution in Swoyambhu, Kathmandu.
            </p>
            <p className="m-0 text-sm leading-7 text-slate-600 sm:text-base">
              We bring together academic learning, practical experiences, and student development from early childhood through higher education.
            </p>
          </div>
        </div>
        <SchoolImageSlider />
      </div>
    </Section>
  )
}

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-navy" aria-labelledby="hero-heading">
      <div
        className="hero-background absolute inset-0 bg-cover bg-[45%_center] sm:bg-center"
        style={{ backgroundImage: "url('/Background_hero.png')" }}
        role="img"
        aria-label="REED students studying in front of their school"
      />
      <div className="hero-photo-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-white/10" aria-hidden="true" />

      <div className="hero-viewport-height wrap relative z-10 flex -translate-y-10 flex-col justify-center pt-10 pb-7 sm:pt-12">
        <div className="w-full max-w-[1110px] lg:-ml-8">
          <div className="max-w-[650px]">
            <span className="hero-badge mb-7 inline-flex w-fit items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-4 py-1.5 text-[17px] font-medium text-navy shadow-sm backdrop-blur-sm">
              <GraduationCap size={17} aria-hidden="true" /> Established in 1998 A.D.
            </span>
            <h1 id="hero-heading" className="hero-heading !text-[42px] !leading-[1.22] sm:!text-[50px] md:!text-[60px] lg:!text-[clamp(68px,5.75vw,88px)]">
              <span className="hero-heading-line">Shaping Minds,</span>
              <span className="hero-heading-line hero-heading-highlight">Building <span className="hero-futures">Futures</span></span>
            </h1>
            <p className="hero-description my-9 max-w-[620px] text-[21px] font-normal leading-[1.7] text-[#526174]">
              Welcome to REED Model Secondary School, where quality education, creativity, discipline and practical learning come together to prepare students for a brighter future.
            </p>
            <div className="hero-actions flex flex-wrap gap-3">
              <Button to="/about" className="group !min-h-[62px] !rounded-xl !bg-[#2166DB] !px-6 !py-4 !text-[18px] !font-bold !text-white shadow-[0_8px_22px_rgba(33,102,219,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:!bg-[#1b57bd]">
                <span className="inline-flex items-center gap-2">Explore Our School <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={16} aria-hidden="true" /></span>
              </Button>
              <Button to="/admissions#enquiry" variant="accent" className="!min-h-[62px] !rounded-xl !px-6 !py-4 !text-[18px] !font-semibold shadow-[0_8px_22px_rgba(232,129,26,0.24)] transition-all duration-300 hover:-translate-y-0.5">Admission Enquiry</Button>
            </div>
          </div>
        </div>

      </div>

      <a href="#school-facts" className="absolute bottom-8 right-8 z-20 hidden flex-col items-center gap-1 text-xs font-semibold text-navy/80 transition hover:text-brand md:flex" aria-label="Scroll down to school facts">
        Scroll Down <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  )
}

export default function Home() {
  usePageMeta('', 'REED Model Secondary School, Swoyambhu, Kathmandu. Co-educational education from Nursery to Grade 12, established 1998 A.D.')
  return (
    <>
      <HeroSection />

      <Section id="school-facts" alt className="!py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quick.map(([Icon, label, value, border, iconStyle]) => (
            <div key={label} className={`card flex h-full min-h-[150px] flex-col items-start !rounded-lg !border-t-[3px] !p-6 text-left ${border}`}>
              <span className={`mb-2 inline-flex h-10 w-10 items-center justify-center rounded-md ${iconStyle}`}>
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</span>
              <b className="mt-1 block text-base leading-snug text-slate-900">{value}</b>
            </div>
          ))}
        </div>
      </Section>

      <SchoolStorySection />

      <Section alt>
        <h2>Why Choose REED?</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{why.map(([i, t]) => <IconCard key={t} icon={i} title={t} />)}</div>
      </Section>

      <Section>
        <h2>Academic Programmes</h2>
        <p className="mb-4 text-slate-600">Education from Nursery to Grade 12, plus Bachelor's and Master's programmes.</p>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            [Building2, 'School', '/about', '/school.png', 'REED school'],
            [GraduationCap, 'College', '/academics', '/college.png', 'REED college'],
          ].map(([I, t, to, image, alt]) => (
            <div key={t} className="card border-t-[3px] border-leaf">
              <img src={image} alt={alt} loading="lazy" className="h-[220px] w-full rounded-xl object-cover" />
              <h3 className="mt-3 flex items-center gap-2"><I size={20} aria-hidden="true" /> {t}</h3>
              <Button to={to} className="mt-2">Learn more</Button>
            </div>
          ))}
        </div>
      </Section>

      <Section alt>
        <h2>Our Learning Environment</h2>
        <p className="mb-4 text-slate-600">A spacious, peaceful and disciplined setting for learning and growing.</p>
        <div className="grid gap-4 md:grid-cols-3">
          <img
            src="/env1.jpg"
            alt="REED classroom"
            className="h-64 w-full rounded-xl object-cover shadow-md"
            loading="lazy"
          />
          <img
            src="/env2.jpg"
            alt="REED school grounds"
            className="h-64 w-full rounded-xl object-cover shadow-md"
            loading="lazy"
          />
          <img
            src="/env3.jpg"
            alt="REED students learning"
            className="h-64 w-full rounded-xl object-cover shadow-md"
            loading="lazy"
          />
        </div>
      </Section>

      <Section>
        <h2>Student Development</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <IconCard icon={Trophy} title="Sports" accent="border-navy" /><IconCard icon={Music} title="Music and dance" accent="border-navy" />
          <IconCard icon={Palette} title="Art and craft" accent="border-navy" /><IconCard icon={Search} title="Research and projects" accent="border-navy" />
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-lg bg-navy p-8 text-white">
          <div><h2 className="!text-white">Scholarship and Admission</h2><p className="m-0">REED offers scholarships for deserving students and a moderate fee structure. Contact the school for details.</p></div>
          <Button to="/admissions#enquiry" variant="accent">Admission Enquiry</Button>
        </div>
      </Section>

      <Section alt className="!py-20">
        <div className="mb-8 max-w-2xl">
          <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-[0.16em] text-brand">Get in touch</span>
          <h2 className="mb-2">Contact REED Model Secondary School</h2>
          <p className="m-0 text-slate-600">Have a question about admissions or school life? Reach our team or send us a message.</p>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <ContactInfo />
            <MapEmbed />
          </div>
          <div className="card border-0 p-6 shadow-[0_18px_50px_rgba(18,40,90,0.10)] sm:p-8">
            <h3 className="mb-1 text-xl">Send us a message</h3>
            <p className="mb-5 text-sm text-slate-600">Fill in the form and we’ll be happy to help.</p>
            <EnquiryForm fields={contactFields} submitLabel="Send Message" />
          </div>
        </div>
      </Section>
    </>
  )
}
