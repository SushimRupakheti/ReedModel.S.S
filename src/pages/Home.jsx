import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Building2, GraduationCap, ClipboardCheck, Users, UserCheck, Target, Wrench, Ruler, Award, Wallet, Palette, Sprout, Trophy, Music, Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/Layout.jsx'
import { Button, Section, IconCard } from '../components/ui.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { ContactInfo, MapEmbed } from '../components/ContactBlock.jsx'
import { contactFields } from '../components/forms.js'

const quick = [
  [Building2, 'Established', '1998 A.D.', '(2054 B.S.)', 'blue'],
  [GraduationCap, 'Education', "Playgroup to Master's Level", '', 'orange'],
  [ClipboardCheck, 'Affiliation', 'National Examinations Board (NEB)', '', 'blue'],
  [Users, 'Institution', 'Co-educational', '', 'orange'],
]
const quickCardStyles = {
  blue: ['before:from-blue-100/90', 'bg-blue-100 text-blue-700', 'border-b-blue-700', 'bg-blue-500'],
  orange: ['before:from-orange-100/90', 'bg-orange-100 text-orange-600', 'border-b-orange-500', 'bg-orange-500'],
}
const why = [
  [UserCheck, 'Experienced Teachers', 'Learn with guidance from experienced, dedicated educators.'],
  [Target, 'Student-Centred Learning', "Learning shaped around each student's needs and potential."],
  [Wrench, 'Practical Education', 'Build skills through hands-on lessons and real-world projects.'],
  [Ruler, 'Academic Discipline', 'Develop focus, responsibility, and strong study habits.'],
  [Award, 'Scholarships', 'Scholarship opportunities support deserving students.'],
  [Wallet, 'Affordable Fee Structure', 'A moderate fee structure helps keep education accessible.'],
  [Palette, 'Creative Activities', 'Explore interests through arts, culture, and creative projects.'],
  [Sprout, 'Holistic Development', 'Grow in confidence, character, teamwork, and wellbeing.'],
]
const whyIconStyles = [
  'bg-blue-50 text-brand', 'bg-violet-50 text-violet-700', 'bg-orange-50 text-orange-700', 'bg-emerald-50 text-emerald-700',
]
const schoolSlides = [
  ['/sliders/img1.jpg', 'REED students building a robotics project'],
  ['/sliders/img2.jpg', 'A student working on a robotics project'],
  ['/sliders/IMG_0523.jpeg', 'REED computer laboratory'],
]
const environmentPhotos = [
  ['/env1.jpg', 'REED classroom'],
  ['/env2.jpeg', 'REED school grounds'],
  ['/env3.jpg', 'REED students learning'],
  ['/env4.jpeg', 'REED learning environment photo 4'],
  ['/env5.png', 'REED learning environment photo 5'],
  ['/env6.jpeg', 'REED learning environment photo 6'],
  ['/env7.JPG', 'REED learning environment photo 7'],
]
const storyHighlights = [
  [Sprout, 'Quality of Life', 'Supportive, well-rounded student development.'],
  [Users, 'Think Tank', 'Ideas, questions, and collaboration.'],
  [Search, 'Research-Based Learning', 'Explore, investigate, and apply.'],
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
      className="relative min-h-[300px] overflow-hidden bg-navy md:min-h-[420px] lg:min-h-[600px]"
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

function EnvironmentReel() {
  return (
    <div className="environment-reel" role="region" aria-label="REED learning environment photos" aria-roledescription="carousel">
      <div className="environment-reel-track">
        {[false, true].map((isDuplicate) => (
          <div key={String(isDuplicate)} className="environment-reel-group" aria-hidden={isDuplicate}>
            {environmentPhotos.map(([src, alt]) => (
              <img
                key={src}
                src={src}
                alt={isDuplicate ? '' : alt}
                className="h-[210px] w-[280px] shrink-0 rounded-xl object-cover shadow-md sm:h-[250px] sm:w-[360px] lg:h-[280px] lg:w-[420px]"
                loading="lazy"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function SchoolBackdrop() {
  return (
    <div className="school-doodle-layer" aria-hidden="true">
      <div className="school-dot-field school-dot-field-top-left" />
      <div className="school-dot-field school-dot-field-top-right" />
      <div className="school-dot-field school-dot-field-bottom-left" />
      <div className="school-dot-field school-dot-field-bottom-right" />
      <div className="school-dot-field school-dot-field-why" />
      <div className="school-dot-field school-dot-field-environment" />
      <svg className="school-doodle school-doodle-cap" viewBox="0 0 64 64" fill="none">
        <path d="m5 22 27-14 27 14-27 14L5 22Z" />
        <path d="M16 28v11c9 7 23 7 32 0V28" />
        <path d="M59 22v18" />
        <circle cx="59" cy="44" r="2.5" />
      </svg>
      <svg className="school-doodle school-doodle-pencil-left" viewBox="0 0 64 64" fill="none">
        <path d="m12 48 32-32 9 9-32 32-12 3 3-12Z" />
        <path d="m38 22 9 9M12 48l9 9" />
      </svg>
      <svg className="school-doodle school-doodle-book" viewBox="0 0 96 64" fill="none">
        <path d="M48 18C36 7 20 7 5 12v38c17-5 31-4 43 7 12-11 26-12 43-7V12C76 7 60 7 48 18Z" />
        <path d="M48 18v39M14 21c10-3 19-2 27 3M14 31c10-3 19-2 27 3M82 21c-10-3-19-2-27 3M82 31c-10-3-19-2-27 3" />
      </svg>
      <svg className="school-doodle school-doodle-atom" viewBox="0 0 64 64" fill="none">
        <ellipse cx="32" cy="32" rx="26" ry="10" />
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)" />
        <circle cx="32" cy="32" r="3" />
      </svg>
      <svg className="school-doodle school-doodle-pencil-right" viewBox="0 0 64 64" fill="none">
        <path d="m12 48 32-32 9 9-32 32-12 3 3-12Z" />
        <path d="m38 22 9 9M12 48l9 9" />
      </svg>
    </div>
  )
}

function SchoolStorySection() {
  return (
    <Section alt className="relative z-10 !bg-transparent !py-14 lg:[&>.wrap]:px-6">
      <div className="grid overflow-hidden rounded-xl border border-line bg-white shadow-[0_14px_38px_rgba(18,40,90,0.10)] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="flex min-h-[360px] items-center p-8 sm:min-h-[420px] sm:p-10 lg:min-h-[600px] lg:items-stretch lg:p-12">
          <div className="w-full lg:flex lg:flex-col lg:justify-center lg:gap-7">
            <div>
              <h2 className="!mb-2 !text-3xl font-extrabold tracking-[-0.04em] sm:!text-4xl lg:!text-[38px]">
                Our Story &amp; <span className="hero-heading-highlight hero-futures">Mission</span>
              </h2>
              <p className="mb-0 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:text-[13px]">
                <Sprout size={16} aria-hidden="true" />
                <span>REED &bull; Research and Educational Development</span>
              </p>
            </div>
            <p className="mb-0 text-justify text-base leading-[1.65] text-slate-700 sm:text-[17px] lg:text-[18px]">
               Established in 1998 A.D., REED Model Secondary School &amp; College is a co-educational institution located in Swoyambhu, Kathmandu. With a commitment to quality education, the school provides a supportive learning environment that encourages academic excellence, creativity, and discipline. It combines classroom learning, practical experiences, and research-based education to support students' overall development. From early childhood to higher education, REED aims to nurture knowledgeable, confident, and responsible individuals prepared for the future.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-0">
              {storyHighlights.map(([Icon, title, text]) => (
                <li key={title} className="flex items-start gap-3 rounded-lg border border-line bg-mist/60 p-4 sm:flex-col sm:gap-3 sm:p-[18px]">
                  <Icon className="mt-0.5 shrink-0 text-brand" size={20} aria-hidden="true" />
                  <div>
                    <h3 className="!mb-1 text-[15px] font-bold leading-snug text-navy">{title}</h3>
                    <p className="m-0 text-sm leading-5 text-slate-600">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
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

      <div className="school-home-backdrop">
      <SchoolBackdrop />

      <Section id="school-facts" alt className="relative z-10 !bg-transparent !py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quick.map(([Icon, label, value, detail, theme]) => {
            const [wash, iconStyle, borderStyle, lineStyle] = quickCardStyles[theme]
            return (
              <div key={label} className={`relative isolate flex h-full min-h-[160px] flex-col items-start overflow-hidden rounded-2xl border border-line border-b-[2px] bg-white p-4 text-left shadow-[0_8px_20px_rgba(18,40,90,0.08)] before:absolute before:-right-8 before:-top-16 before:h-44 before:w-44 before:rounded-full before:bg-gradient-to-br before:to-transparent before:content-[''] sm:min-h-[175px] sm:p-5 ${wash} ${borderStyle}`}>
                <span className={`relative z-10 mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11 ${iconStyle}`}>
                  <Icon size={23} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500 sm:text-xs">{label}</span>
                <b className="relative z-10 mt-1 block text-lg font-extrabold leading-tight text-navy sm:text-xl">{value}</b>
                {detail && <span className="relative z-10 mt-0.5 text-sm font-semibold leading-tight text-slate-500 sm:text-base">{detail}</span>}
                <span className={`absolute bottom-4 left-4 h-1 w-10 rounded-full opacity-80 sm:left-5 ${lineStyle}`} aria-hidden="true" />
              </div>
            )
          })}
        </div>
      </Section>

      <SchoolStorySection />

      <Section alt className="relative z-10 !bg-transparent !py-16">
        <div className="mb-10 text-center">
          <h2 className="!mb-3 !text-3xl sm:!text-4xl">Why Choose <span className="text-brand">REED</span>?</h2>
          <div className="mx-auto h-1 w-14 rounded-full bg-accent" aria-hidden="true" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {why.map(([Icon, title, description], index) => (
            <div
              key={title}
              className={`min-h-[190px] rounded-xl border border-line bg-white p-5 shadow-[0_8px_24px_rgba(18,40,90,0.08)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(18,40,90,0.12)] lg:col-span-2 ${index === 6 ? 'lg:col-start-2' : ''} ${index === 7 ? 'lg:col-start-4' : ''}`}
            >
              <span className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full ${whyIconStyles[index % whyIconStyles.length]}`}>
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3 className="!mb-0 text-base font-semibold">{title}</h3>
              <p className="mb-0 mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
        <div className="mt-9 flex justify-center">
          <Button to="/about" className="group !rounded-lg !bg-brand !px-6 !py-3 !text-white shadow-md transition hover:-translate-y-0.5">
            <span className="inline-flex items-center gap-2">Discover More About Us <ArrowRight size={16} aria-hidden="true" /></span>
          </Button>
        </div>
      </Section>

      <Section className="relative z-10 bg-white">
        <h2>Academic Programmes</h2>
        <p className="mb-4 text-slate-600">Education from Nursery to Grade 12, plus Bachelor's and Master's programmes.</p>
        <div
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          role="region"
          aria-label="Academic programme levels"
          tabIndex={0}
        >
          {[
            [Building2, 'School', 'Early to Secondary', 'Nursery through Grade 12, supporting academic and practical growth.', '/levels/school_level.jpeg', 'REED school', '/academics#bachelors', 'bg-blue-50 text-brand'],
            [GraduationCap, "Bachelor's Level", 'Undergraduate', 'BBS (T.U.), BCA (T.U.) and BHM (P.U.), covering business, computing, and hospitality.', '/levels/college_level.jpeg', "Bachelor's programmes at REED College", '/academics#bachelors', 'bg-violet-50 text-violet-700'],
            [GraduationCap, "Master's Level", 'Postgraduate', 'MBS (T.U.), with advanced study in business and management.', '/levels/masters_level.jpg', "Master's programme at REED College", '/academics#masters', 'bg-emerald-50 text-emerald-700'],
          ].map(([I, title, level, description, image, alt, to, badgeStyle]) => (
            <div key={title} className="card group flex min-w-[280px] flex-1 snap-start flex-col !rounded-2xl !p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(18,40,90,0.14)]">
              <img src={image} alt={alt} loading="lazy" className="h-[220px] w-full rounded-xl object-cover" />
              <span className={`mb-1 mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle}`}>
                <I size={13} aria-hidden="true" />
                {level}
              </span>
              <h3 className="mt-2 flex items-center gap-2"><I className="text-navy" size={20} aria-hidden="true" /> {title}</h3>
              <p className="mb-5 mt-1 text-sm leading-6 text-slate-600">{description}</p>
              <Button to={to} className="mt-auto self-start !rounded-lg !px-4 !py-2">
                <span className="inline-flex items-center gap-2">Learn more <ArrowRight size={15} aria-hidden="true" /></span>
              </Button>
            </div>
          ))}
        </div>
      </Section>

      <Section alt className="relative z-10 !bg-transparent">
        <h2>Our Learning Environment</h2>
        <p className="mb-4 text-slate-600">A spacious, peaceful and disciplined setting for learning and growing.</p>
        <EnvironmentReel />
      </Section>

      <Section className="relative z-10 bg-white">
        <h2>Student Development</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Trophy, 'Sports'],
            [Music, 'Music and dance'],
            [Palette, 'Art and craft'],
            [Search, 'Research and projects'],
          ].map(([Icon, title]) => (
            <Link
              key={title}
              to="/student-life"
              className="group flex min-h-[112px] items-center gap-4 rounded-xl border border-line bg-white p-5 text-navy shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-blue-50 text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon size={21} aria-hidden="true" />
              </span>
              <span className="flex-1 text-[15px] font-semibold">{title}</span>
              <ArrowRight className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand" size={17} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Section>

      <Section className="relative z-10 bg-white !pt-0">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-lg bg-navy p-8 text-white">
          <div><h2 className="!text-white">Scholarship and Admission</h2><p className="m-0">REED offers scholarships for deserving students and a moderate fee structure. Contact the school for details.</p></div>
          <Button to="/admissions#enquiry" variant="accent">Admission Enquiry</Button>
        </div>
      </Section>

      <Section alt className="relative z-10 !bg-transparent !py-20">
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
      </div>
    </>
  )
}
