// Central place for school content. Edit here, not in the pages.
export const SITE = {
  name: 'REED Model Secondary School',
  subtitle: 'Research and Educational Development',
  address: 'Nagarjun-2, Swoyambhu, Kathmandu, Nepal',
  shortAddress: 'Swoyambhu, Kathmandu, Nepal',
  email: 'info@reedschool.edu.np',
  phones: ['+977-1-4890465', '+977-1-4890499'],
  web: 'www.reedschool.edu.np',
  social: [{ name: 'Facebook', url: 'https://www.facebook.com/reedmodelschoolnp' }], // TODO: add official social media URLs
  mapQuery:  'REED Model Secondary School, Thulobharyang, Swoyambhu, Kathmandu, Nepal',
  // Optional: paste the Google Maps embed URL (src of the iframe) here
  mapEmbedUrl: 'https://www.google.com/maps?q=27.7217587,85.2829705&output=embed',
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about', children: [
    { label: 'About REED', to: '/about' },
    { label: 'Vision & Mission', to: '/about#vision' },
    { label: 'Values & Objectives', to: '/about#values' } ] },
  { label: 'Academics', to: '/academics', children: [
    { label: 'All Levels', to: '/academics' },
    { label: '+2 Science', to: '/academics#science' },
    { label: '+2 Management', to: '/academics#management' },
    { label: '+2 Humanities', to: '/academics#humanities' },
    { label: '+2 Law', to: '/academics#law' },
    { label: "Bachelor's Programmes", to: '/academics#bachelors' },
    { label: "Master's Programme", to: '/academics#masters' } ] },
  { label: 'Admissions', to: '/admissions', children: [
    { label: 'Admission Process', to: '/admissions' },
    { label: 'Enquiry Form', to: '/admissions#enquiry' },
    { label: 'FAQs', to: '/admissions#faq' } ] },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Student Life', to: '/student-life' },
  { label: 'Contact', to: '/contact' },
]

export const LEVELS = ['Nursery – ECD', 'Primary', 'Lower Secondary', 'Secondary', '+2 Science', '+2 Management', '+2 Humanities', '+2 Law', "BBS (T.U.)", "BCA (T.U.)", "BHM (P.U.)", "MBS (T.U.)"]

export const FAQS = [
  ['Which classes are available?', "Nursery to Grade 12, including +2 Science, Management, Humanities and Law, plus BBS, BCA, BHM and MBS programmes."],
  ['Does REED offer scholarships?', 'Yes, for deserving students. Please contact the school for details.'],
  ['What are the fees?', 'REED has a moderate fee structure. Please contact the school office for current fee details.'],
  ['How do I apply?', 'Send an enquiry through the form or call +977-1-4890465.'],
]

export const OBJECTIVES = [
  'Encourage academic and practical excellence through innovative teaching.',
  'Support all-round development through curricular and extracurricular activities.',
  'Promote learning by doing.',
  'Develop discipline, confidence, strong character and personality.',
  'Nurture creativity through balanced education.',
  'Provide accessible, flexible and innovative learning opportunities.',
  'Create a supportive environment where students are cared for and encouraged.',
  'Promote research-oriented and value-based skills.',
  'Understand community needs and encourage positive social values.',
]

export const FACILITIES = [
  ['Spacious and peaceful environment', 'A calm setting that supports learning.'],
  ['Qualified and experienced teachers', 'Teachers who guide students with care.'],
  ['Student-centred classrooms', 'Teaching built around the learner.'],
  ['Project-based learning', 'Research-oriented, hands-on work.'],
  ['Music and dance', 'Creative expression through performance.'],
  ['Art and craft', 'Skills and imagination through making.'],
  ['Sports and physical activities', 'Exercise, teamwork and fitness.'],
  ['Co-curricular programmes', 'Activities beyond the classroom.'],
  ['Scholarship opportunities', 'Support for deserving students.'],
]

export const STUDENT_LIFE = [
  'Sports and physical activities', 'Music and dance', 'Art and creativity',
  'Project work and practical learning', 'Cultural and educational activities', 'Discipline and personal development',
]
