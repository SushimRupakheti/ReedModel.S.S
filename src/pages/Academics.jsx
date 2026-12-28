import { ArrowRight, Baby, BookOpen, BookMarked, GraduationCap, FlaskConical, BarChart3, Target, Wrench, Lightbulb, Ruler, Repeat } from 'lucide-react'
import { usePageMeta } from '../components/Layout.jsx'
import { Section, PageHeader, IconCard, Button } from '../components/ui.jsx'

const levels = [
  { icon: Baby, stage: 'Early learning', title: 'ECD', detail: 'Early Childhood Development', theme: 'blue' },
  { icon: BookOpen, stage: 'School education', title: 'Nursery to Grade 10', theme: 'orange' },
  { icon: BookMarked, stage: 'Higher secondary', title: '+2', detail: 'Science · Management · Humanities · Law', theme: 'blue' },
  { icon: GraduationCap, stage: 'Undergraduate', title: "Bachelor's Degrees", detail: 'BBS (T.U.) · BCA (T.U.) · BHM (P.U.)', theme: 'orange' },
  { icon: GraduationCap, stage: 'Postgraduate', title: "Master's Level", detail: 'MBS (T.U.)', theme: 'blue' },
]
const levelCardStyles = {
  blue: ['before:from-blue-100/90', 'bg-blue-100 text-blue-700', 'border-b-blue-700', 'bg-blue-500'],
  orange: ['before:from-orange-100/90', 'bg-orange-100 text-orange-600', 'border-b-orange-500', 'bg-orange-500'],
}
const approach = [[Target, 'Student-centred teaching'], [Wrench, 'Practical and project-based learning'], [Lightbulb, 'Research and creativity'], [Ruler, 'Academic discipline'], [Repeat, 'Continuous learning and development']]

function Programme({ id, icon: I, stage, badgeStyle, name, text, image, imagePosition = 'object-center', alt, to = '/admissions#enquiry', action = 'Enquire Now' }) {
  return (
    <article id={id} className="card group flex h-full flex-col !rounded-2xl !p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(18,40,90,0.14)]">
      {image && <img src={image} alt={alt} loading="lazy" className={`h-[220px] w-full rounded-xl object-cover ${imagePosition}`} />}
      {stage && (
        <span className={`mb-1 mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle}`}>
          <I size={13} aria-hidden="true" />
          {stage}
        </span>
      )}
      <h3 className="mt-2 flex items-center gap-2"><I className="text-navy" size={20} aria-hidden="true" /> {name}</h3>
      <p className="mb-5 mt-1 text-sm leading-6 text-slate-600">{text}</p>
      <Button to={to} className="mt-auto self-start !rounded-lg !px-4 !py-2">
        <span className="inline-flex items-center gap-2">{action} <ArrowRight size={15} aria-hidden="true" /></span>
      </Button>
    </article>
  )
}

export default function Academics() {
  usePageMeta('Academics', "Educational levels at REED Model Secondary School, including +2 Science, Management, Humanities and Law, plus Bachelor's and Master's programmes.")
  return (
    <>
      <PageHeader title="Academics" text="Education from ECD through Master's level." />
      <Section>
        <h2>Educational Levels</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {levels.map(({ icon: Icon, stage, title, detail, theme }) => {
            const [wash, iconStyle, borderStyle, lineStyle] = levelCardStyles[theme]
            return (
              <article key={title} className={`relative isolate flex h-full min-h-[160px] flex-col items-start overflow-hidden rounded-2xl border border-line border-b-[2px] bg-white p-4 text-left shadow-[0_8px_20px_rgba(18,40,90,0.08)] before:absolute before:-right-8 before:-top-16 before:h-44 before:w-44 before:rounded-full before:bg-gradient-to-br before:to-transparent before:content-[''] sm:min-h-[175px] sm:p-5 ${wash} ${borderStyle}`}>
                <span className={`relative z-10 mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11 ${iconStyle}`}>
                  <Icon size={23} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500 sm:text-xs">{stage}</span>
                <b className="relative z-10 mt-1 block text-lg font-extrabold leading-tight text-navy sm:text-xl">{title}</b>
                {detail && <span className="relative z-10 mt-0.5 text-sm font-semibold leading-tight text-slate-500 sm:text-base">{detail}</span>}
                <span className={`absolute bottom-4 left-4 h-1 w-10 rounded-full opacity-80 sm:left-5 ${lineStyle}`} aria-hidden="true" />
              </article>
            )
          })}
        </div>
      </Section>
      <Section id="school-education">
        <h2>School Education</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Programme id="ecd" icon={Baby} stage="Early Childhood" badgeStyle="bg-blue-50 text-brand" name="Early Childhood Development (ECD)" text="Early Childhood Development for young learners. Contact the school for programme details." image="/env3.jpg" imagePosition="object-top" alt="Young REED student holding a graduation certificate" />
          <Programme id="grade-1-10" icon={BookOpen} stage="School Education" badgeStyle="bg-blue-50 text-brand" name="Grade 1–10" text="School education for students from Grade 1 to Grade 10. Contact the school for programme details." image="/levels/school_level.jpeg" alt="REED school campus and students" />
        </div>
      </Section>
      <Section id="higher-secondary" alt>
        <h2>Grade 11 and 12 Programmes</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Programme id="science" icon={FlaskConical} stage="Higher Secondary" badgeStyle="bg-blue-50 text-brand" name="Ten Plus Two (+2) Science" text="A science stream for students in Grade 11 and 12. Contact the school for programme details." image="/science.png" alt="Science programme at REED" />
          <Programme id="management" icon={BarChart3} stage="Higher Secondary" badgeStyle="bg-blue-50 text-brand" name="Ten Plus Two (+2) Management" text="A management stream for students in Grade 11 and 12. Contact the school for programme details." image="/management.png" alt="Management programme at REED" />
          <Programme id="humanities" icon={BookOpen} stage="Higher Secondary" badgeStyle="bg-blue-50 text-brand" name="Ten Plus Two (+2) Humanities" text="A humanities stream for students in Grade 11 and 12. Contact the school for programme details." image="/college.png" alt="Humanities programme at REED" />
          <Programme id="law" icon={BookMarked} stage="Higher Secondary" badgeStyle="bg-blue-50 text-brand" name="Ten Plus Two (+2) Law" text="A law stream for students in Grade 11 and 12. Contact the school for programme details." image="/college.png" alt="Law programme at REED" />
        </div>
      </Section>
      <Section>
        <h2 id="bachelors">Bachelor's Programmes</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Programme id="bbs" icon={GraduationCap} stage="Undergraduate" badgeStyle="bg-blue-50 text-brand" name="BBS (T.U.)" text="Affiliated with Tribhuvan University." image="/college.png" alt="Bachelor's programmes at REED College" />
          <Programme id="bca" icon={GraduationCap} stage="Undergraduate" badgeStyle="bg-blue-50 text-brand" name="BCA (T.U.)" text="Affiliated with Tribhuvan University." image="/college.png" alt="Bachelor's programmes at REED College" />
          <Programme id="bhm" icon={GraduationCap} stage="Undergraduate" badgeStyle="bg-blue-50 text-brand" name="BHM (P.U.)" text="Affiliated with Pokhara University." image="/college.png" alt="Bachelor's programmes at REED College" />
        </div>
      </Section>
      <Section alt>
        <h2 id="masters">Master's Programme</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Programme id="mbs" icon={GraduationCap} stage="Postgraduate" badgeStyle="bg-blue-50 text-brand" name="MBS (T.U.)" text="Affiliated with Tribhuvan University." image="/levels/masters_level.jpg" alt="Master's programme at REED College" />
        </div>
      </Section>
      <Section>
        <h2>Our Approach to Learning</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{approach.map(([i, t]) => <IconCard key={t} icon={i} title={t} />)}</div>
      </Section>
    </>
  )
}
