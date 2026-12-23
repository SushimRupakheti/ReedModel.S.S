import { Baby, BookOpen, Book, BookMarked, GraduationCap, FlaskConical, BarChart3, Target, Wrench, Lightbulb, Ruler, Repeat } from 'lucide-react'
import { usePageMeta } from '../components/Layout.jsx'
import { Section, PageHeader, IconCard, Button } from '../components/ui.jsx'

const levels = [
  [Baby, 'Early Childhood Development (ECD)'],
  [BookOpen, 'Primary Level'],
  [Book, 'Lower Secondary Level'],
  [BookMarked, 'Secondary Level'],
  [GraduationCap, 'Grade 11 and Grade 12', '+2 Science, Management, Humanities and Law'],
  [GraduationCap, "Bachelor's Level", 'BBS (T.U.), BCA (T.U.) and BHM (P.U.)'],
  [GraduationCap, "Master's Level", 'MBS (T.U.)'],
]
const approach = [[Target, 'Student-centred teaching'], [Wrench, 'Practical and project-based learning'], [Lightbulb, 'Research and creativity'], [Ruler, 'Academic discipline'], [Repeat, 'Continuous learning and development']]

function Programme({ id, icon: I, name, text, image, alt }) {
  return (
    <div id={id} className="card border-t-[3px] border-leaf">
      {image && <img src={image} alt={alt} loading="lazy" className="h-[220px] w-full rounded-xl object-cover" />}
      <h3 className={`${image ? 'mt-3 ' : ''}flex items-center gap-2`}><I size={20} aria-hidden="true" /> {name}</h3>
      <p>{text}</p>
      <Button to="/admissions#enquiry">Enquire Now</Button>
    </div>
  )
}

export default function Academics() {
  usePageMeta('Academics', "Educational levels at REED Model Secondary School, including +2 Science, Management, Humanities and Law, plus Bachelor's and Master's programmes.")
  return (
    <>
      <PageHeader title="Academics" text="Education from Nursery through Master's level." />
      <Section>
        <h2>Educational Levels</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{levels.map(([i, t, text]) => <IconCard key={t} icon={i} title={t} text={text} accent="border-navy" />)}</div>
        <p className="mt-3 text-xs text-slate-500">Subject lists and results are not shown. Add them once confirmed by the school.</p>
      </Section>
      <Section alt>
        <h2>Grade 11 and 12 Programmes</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Programme id="science" icon={FlaskConical} name="Ten Plus Two (+2) Science" text="A science stream for students in Grade 11 and 12. Contact the school for programme details." image="/science.png" alt="Science programme at REED" />
          <Programme id="management" icon={BarChart3} name="Ten Plus Two (+2) Management" text="A management stream for students in Grade 11 and 12. Contact the school for programme details." image="/management.png" alt="Management programme at REED" />
          <Programme id="humanities" icon={BookOpen} name="Ten Plus Two (+2) Humanities" text="A humanities stream for students in Grade 11 and 12. Contact the school for programme details." image="/college.png" alt="Humanities programme at REED" />
          <Programme id="law" icon={BookMarked} name="Ten Plus Two (+2) Law" text="A law stream for students in Grade 11 and 12. Contact the school for programme details." image="/college.png" alt="Law programme at REED" />
        </div>
      </Section>
      <Section>
        <h2 id="bachelors">Bachelor's Programmes</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Programme id="bbs" icon={GraduationCap} name="BBS (T.U.)" text="Affiliated with Tribhuvan University." image="/college.png" alt="Bachelor's programmes at REED College" />
          <Programme id="bca" icon={GraduationCap} name="BCA (T.U.)" text="Affiliated with Tribhuvan University." image="/college.png" alt="Bachelor's programmes at REED College" />
          <Programme id="bhm" icon={GraduationCap} name="BHM (P.U.)" text="Affiliated with Pokhara University." image="/college.png" alt="Bachelor's programmes at REED College" />
        </div>
      </Section>
      <Section alt>
        <h2 id="masters">Master's Programme</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Programme id="mbs" icon={GraduationCap} name="MBS (T.U.)" text="Affiliated with Tribhuvan University." image="/college.png" alt="Master's programme at REED College" />
        </div>
      </Section>
      <Section>
        <h2>Our Approach to Learning</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{approach.map(([i, t]) => <IconCard key={t} icon={i} title={t} />)}</div>
      </Section>
    </>
  )
}
