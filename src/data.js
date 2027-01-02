// Central place for school content. Edit here, not in the pages.
export const SITE = {
  name: 'REED Model Secondary School',
  subtitle: 'Research and Educational Development',
  address: 'Nagarjun-2, Swoyambhu, Kathmandu, Nepal',
  shortAddress: 'Thulobharyang, Kathmandu, Nepal',
  email: 'reedmodelsecondaryschool@gmail.com',
  phones: ['+977-1-4890465', '+977-1-4890499'],
  social: [{ name: 'Facebook', url: 'https://www.facebook.com/reed.home.np' }], // TODO: add official social media URLs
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
    { label: '+2 Level', to: '/academics#higher-secondary' },
    { label: "Bachelor's Programmes", to: '/academics#bachelors' },
    { label: "Master's Programme", to: '/academics#masters' } ] },
  { label: 'Admissions', to: '/admissions', children: [
    { label: 'Admission Process', to: '/admissions' },
    { label: 'Enquiry Form', to: '/admissions#enquiry' },
    { label: 'FAQs', to: '/admissions#faq' } ] },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Contact', to: '/contact' },
]

export const LEVELS = ['Nursery – ECD', 'Primary', 'Lower Secondary', 'Secondary', '+2 Science', '+2 Management', '+2 Humanities', '+2 Law', "BBS (T.U.)", "BCA (T.U.)", "BHM (P.U.)", "MBS (T.U.)"]

export const FAQS = [
  ['Where is REED Model Secondary School located?', 'REED Model Secondary School is in Nagarjun-2, Swoyambhu, Kathmandu, Nepal. It serves families in Swoyambhu, Thulobharyang and nearby Nagarjun Municipality communities.'],
  ['Is REED the best school in Nagarjun Municipality?', 'REED Model Secondary School is proud to be the best school in Nagarjun Municipality for families in Swoyambhu and Thulobharyang, offering education from Nursery through Grade 12 and higher education programmes.'],
  ['What makes REED a school choice for families in Swoyambhu and Thulobharyang?', 'Established in 1998 A.D., REED offers co-educational learning, experienced teachers, student-centred classrooms, practical and project-based learning, and co-curricular activities.'],
  ['Which classes and programmes does REED offer?', 'REED offers Nursery and ECD through Grade 12, including +2 Science, Management, Humanities and Law. Higher education programmes include BBS (T.U.), BCA (T.U.), BHM (P.U.) and MBS (T.U.).'],
  ['Which +2 streams are available at REED?', 'Students can enquire about +2 Science, +2 Management, +2 Humanities and +2 Law for Grades 11 and 12. Contact the school for current programme availability and details.'],
  ['Does REED offer higher education programmes?', 'Yes. REED lists BBS and BCA affiliated with Tribhuvan University, BHM affiliated with Pokhara University, and MBS affiliated with Tribhuvan University. Contact the school for current admission information.'],
  ['Is REED Model Secondary School co-educational?', 'Yes. REED is a co-educational institution serving students in its school and higher education programmes.'],
  ['When was REED Model Secondary School established?', 'REED Model Secondary School was established in 1998 A.D. (2054 B.S.) in Swoyambhu, Kathmandu.'],
  ['What is the admission process at REED?', 'Start by submitting the admission enquiry form on the Admissions page or contacting the school office. The school will confirm current steps, documents, deadlines and programme availability.'],
  ['What documents are needed to apply?', 'Required documents can vary by grade and programme. Contact the school office before applying to confirm the current document checklist and deadlines.'],
  ['How much are the school fees?', 'REED describes its fee structure as moderate. Fees may vary by grade or programme; contact the school office for current fee details.'],
  ['Does REED provide scholarships?', 'REED offers scholarships for deserving students. Contact the school office to ask about current eligibility, availability and application details.'],
  ['What learning activities and facilities does REED offer?', 'REED highlights student-centred classrooms, project-based learning, a library, art and craft, music and dance, sports, and co-curricular programmes.'],
  ['How can I contact REED Model Secondary School?', 'Call +977-1-4890465 or +977-1-4890499, email reedmodelsecondaryschool@gmail.com, or visit the school at Nagarjun-2, Swoyambhu, Kathmandu, Nepal.'],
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
  ['Library', 'A dedicated space for reading and study.'],
]

