export type ProgramPillar = {
  id: string
  number: string
  category: string
  title: string
  shortTitle: string
  tagline: string
  summary: string
  highlights: string[]
  accessibilityTags: string[]
  image: string
  imageAlt: string
  primaryAction: {
    label: string
    href: string
    external?: boolean
  }
  secondaryNote: string
}

export type EcosystemPlatform = {
  id: string
  badge: string
  name: string
  role: string
  description: string
  features: string[]
  href: string
  ctaLabel: string
  external: boolean
  accent: 'teal' | 'ochre' | 'forest'
}

export type CoreValue = {
  title: string
  description: string
}

export type RecognitionAward = {
  title: string
  category: string
  description: string
}

export type TeamMember = {
  name: string
  role: string
  credentials: string
  bio: string
  initials: string
}

export type PartnerOrg = {
  name: string
  href: string
  focus: string
  logo: string
}

export const organizationInfo = {
  name: 'Deaf Outreach Program',
  acronym: 'DEAFOP',
  foundedYear: '2011',
  location: 'DEAFOP Centre, Runyenjes, along the Embu–Meru Highway, Embu, Kenya',
  phone: '+254 739 890 070',
  phoneHref: 'tel:+254739890070',
  email: 'info@deafopkenya.org',
  emailHref: 'mailto:info@deafopkenya.org',
  website: 'https://deafopkenya.org/',
  shuleUrl: 'https://v2-deafop-lms.onrender.com/',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=org.deafop.digital_library',
  mission:
    'To mainstream Deaf and disability issues across all aspects of social, cultural, economic, and political development.',
  vision:
    'An inclusive society where Deaf and disabled persons can enjoy their human rights and achieve their full potential.',
}

export const coreValues: CoreValue[] = [
  {
    title: 'Integrity',
    description: 'Transparent, accountable stewardship with learners, schools, communities, and partners.',
  },
  {
    title: 'Non-discrimination',
    description: 'Equal participation and dignified access for Deaf and hearing people alike.',
  },
  {
    title: 'Compassion',
    description: 'Human-centered design rooted in lived Deaf experiences across Kenya.',
  },
  {
    title: 'Excellence',
    description: 'High-craft Kenyan Sign Language media, pedagogy, and practical training.',
  },
  {
    title: 'Respect',
    description: 'Honoring Kenyan Sign Language as a rich, natural language and Deaf culture as strength.',
  },
]

export const programPillars: ProgramPillar[] = [
  {
    id: 'digital-library',
    number: '01',
    category: 'Digital Solutions & Content',
    title: 'Deaf Digital Library & Shule LMS',
    shortTitle: 'Digital Library',
    tagline: 'Curriculum-aligned learning in Kenyan Sign Language — online and offline.',
    summary:
      'Traditional text-heavy materials create avoidable barriers for Deaf learners. DEAFOP translates, localizes, and digitizes academic subjects and life-skills collections into Kenyan Sign Language (KSL) with captions and transcripts—accessible via Shule online and offline in rural school labs.',
    highlights: [
      'Form 4 academic collections including Agriculture, Biology, Computer Studies, and KSL',
      'Life & Employability Skills: Sports Life Skills, Basic Digital Skills, Pastry, and Detergent Making',
      'Offline-ready school deployment alongside the Shule web platform and Android app',
    ],
    accessibilityTags: ['Kenyan Sign Language (KSL)', 'Captions & Transcripts', 'Offline-capable'],
    image: '/assets/images/program-digital-library.jpg',
    imageAlt:
      'Kenyan Deaf secondary students collaborating around a laptop and tablet in a sunlit classroom while signing clearly.',
    primaryAction: {
      label: 'Explore Shule LMS',
      href: 'https://v2-deafop-lms.onrender.com/',
      external: true,
    },
    secondaryNote: 'Also available on Android via the DEAFOP Digital Library app.',
  },
  {
    id: 'idt-tvet',
    number: '02',
    category: 'Skills Development & TVET',
    title: 'Institute for Disability Training (IDT)',
    shortTitle: 'Skills & TVET',
    tagline: 'Practical vocational training bridging school to sustainable livelihoods.',
    summary:
      'Operating as DEAFOP’s Technical and Vocational Education and Training (TVET) institution, the Institute for Disability Training equips Deaf youth with hands-on vocational craft, workplace readiness, and entrepreneurship pathways for long-term economic independence.',
    highlights: [
      'Hands-on vocational tracks connecting practical craft to local enterprise',
      'Entrepreneurship & income readiness: pitching ideas, digital selling, and career planning',
      'Supportive, sign-language-accessible instruction built for Deaf trainees',
    ],
    accessibilityTags: ['TVET Training', 'Vocational Pathways', 'Career Readiness'],
    image: '/assets/images/program-idt-tvet.jpg',
    imageAlt:
      'Kenyan Deaf vocational trainees smiling and signing in a bright modern pastry and culinary training studio.',
    primaryAction: {
      label: 'Partner with IDT',
      href: '#get-involved',
    },
    secondaryNote: 'Based in Runyenjes, Embu County, serving Deaf youth transitioning to work.',
  },
  {
    id: 'srhr-health',
    number: '03',
    category: 'Health & Youth Empowerment',
    title: 'SRHR Sign Language Mobile App & Media',
    shortTitle: 'SRHR & Media',
    tagline: 'Accessible sexual and reproductive health information in KSL.',
    summary:
      'Deaf youth, girls, and women are frequently excluded from vital health campaigns delivered only through audio or dense print. DEAFOP delivers localized Sexual and Reproductive Health and Rights (SRHR) education through KSL mobile apps and relatable drama series.',
    highlights: [
      'Android & iOS KSL resources designed specifically with Deaf youth, girls, and women',
      'Localized CSE learning media including City Girl (Seasons 1 & 2) and Silent Cry',
      'Clear, stigma-free visual storytelling covering relationships, health choices, and online safety',
    ],
    accessibilityTags: ['KSL Health Media', 'Youth & Women Focus', 'Mobile Accessible'],
    image: '/assets/images/program-srhr-community.jpg',
    imageAlt:
      'Confident Kenyan Deaf young women and an educator in a bright workshop room communicating in sign language while viewing a smartphone.',
    primaryAction: {
      label: 'Get the Digital Library App',
      href: 'https://play.google.com/store/apps/details?id=org.deafop.digital_library',
      external: true,
    },
    secondaryNote: 'Co-created with Deaf educators and native KSL communicators.',
  },
  {
    id: 'school-advocacy',
    number: '04',
    category: 'Access Support & Policy',
    title: 'School Partnerships & Disability Advocacy',
    shortTitle: 'Schools & Policy',
    tagline: 'Co-developing curriculum with Deaf schools and shifting systemic policy.',
    summary:
      'Lasting inclusion requires both classroom tools and systemic change. DEAFOP partners directly with Deaf schools across Kenya to integrate digital learning while conducting disability research and lobbying public and private institutions for equitable policies.',
    highlights: [
      'Direct collaboration with Deaf learning institutions to co-create curriculum media',
      'Classroom integration and educator support for offline digital libraries',
      'Evidence-based disability research and policy advocacy against discrimination',
    ],
    accessibilityTags: ['School Co-design', 'Policy Influence', 'Disability Research'],
    image: '/assets/images/hero-deafop.jpg',
    imageAlt:
      'Kenyan Deaf students and an educator signing joyfully together in a sunlit learning studio.',
    primaryAction: {
      label: 'Connect Your School',
      href: '#get-involved',
    },
    secondaryNote: 'Open to Kenyan Deaf schools, educators, and institutional partners.',
  },
]

export const ecosystemPlatforms: EcosystemPlatform[] = [
  {
    id: 'shule',
    badge: 'Web Learning Platform',
    name: 'DEAFOP Shule LMS',
    role: 'shule.deafopkenya.org',
    description:
      'Structured learning pathways covering Life & Career Readiness, Vocational & Emerging Skills, and Entrepreneurship—designed for Deaf and hearing learners.',
    features: ['3 Guided Learning Pathways', 'KSL, Captions & Transcripts', 'Academic & CSE Media'],
    href: 'https://v2-deafop-lms.onrender.com/',
    ctaLabel: 'Open Shule LMS',
    external: true,
    accent: 'teal',
  },
  {
    id: 'digital-library-app',
    badge: 'Mobile Application',
    name: 'DEAFOP Digital Library',
    role: 'Google Play Store',
    description:
      'Take Kenyan Sign Language lessons anywhere. Built for learners and schools where mobile access and low-bandwidth reliability matter most.',
    features: ['Android Mobile Access', 'KSL Video Collections', 'Designed for Kenyan Learners'],
    href: 'https://play.google.com/store/apps/details?id=org.deafop.digital_library',
    ctaLabel: 'Download on Google Play',
    external: true,
    accent: 'ochre',
  },
  {
    id: 'deafop-centre',
    badge: 'In-Person & Community',
    name: 'DEAFOP Centre & IDT',
    role: 'Runyenjes, Embu County',
    description:
      'Our physical hub along the Embu–Meru Highway uniting KSL content production, school liaison outreach, and hands-on TVET training.',
    features: ['Institute for Disability Training', 'KSL Content Studio', 'School & Community Liaison'],
    href: '#contact',
    ctaLabel: 'Visit or Contact Us',
    external: false,
    accent: 'forest',
  },
]

export const awards: RecognitionAward[] = [
  {
    title: 'Presidential Trailblazer Award',
    category: 'National Recognition',
    description: 'Honoring pioneering leadership in inclusive education and community transformation in Kenya.',
  },
  {
    title: 'National Gender & Equality Commission Award',
    category: 'Equality & Rights',
    description: 'Recognizing sustained advancement of disability rights, gender equality, and accessible SRHR information.',
  },
  {
    title: 'DIAR Award',
    category: 'Diversity & Inclusion',
    description: 'Diversity and Inclusion Awards & Recognition celebrating measurable impact in Deaf digital inclusion.',
  },
]

export const teamMembers: TeamMember[] = [
  {
    name: 'Ann Gloria Njoki',
    role: 'Founder & Executive Director',
    credentials: 'B.A. Community Development',
    bio: 'Development and disability inclusion specialist with over 10 years of experience delivering disability inclusion programs. Founded DEAFOP in Embu in 2011.',
    initials: 'AN',
  },
  {
    name: 'Oscar Mwangi',
    role: 'School Liaison Person',
    credentials: 'B.A. Special Education · M.Ed.',
    bio: 'Deaf education specialist with a 24-year teaching background in Kenyan Deaf schools, guiding curriculum co-creation and school partnerships.',
    initials: 'OM',
  },
  {
    name: 'Elias Kithumbu',
    role: 'KSL Trainer & Deaf Liaison Officer',
    credentials: 'Diploma in Early Childhood Development',
    bio: 'Native Kenyan Sign Language user with 8 years of experience in Deaf programming, anchoring authentic KSL pedagogy and community engagement.',
    initials: 'EK',
  },
  {
    name: 'Emma Akoya',
    role: 'Finance & Administration',
    credentials: 'B.Sc. Business Finance',
    bio: 'Accountant with 12 years of experience across banking, business, and non-profit financial stewardship and organizational governance.',
    initials: 'EA',
  },
  {
    name: 'Nathan Muchiri',
    role: 'Communication & ICT',
    credentials: 'Web & Mobile Technologies',
    bio: 'Over 10 years of experience building web platforms, mobile applications, and accessible digital solutions powering DEAFOP’s learning ecosystem.',
    initials: 'NM',
  },
]

export const partners: PartnerOrg[] = [
  { name: 'Dovetail Impact', href: 'https://dovetailimpact.org/', focus: 'Impact Philanthropy', logo: '/assets/partners/dovetail.png' },
  { name: 'Voice', href: 'https://voice.global/', focus: 'Inclusion & Rights', logo: '/assets/partners/voice.png' },
  { name: 'AmplifyChange', href: 'https://amplifychange.org/', focus: 'SRHR Advocacy', logo: '/assets/partners/amplifychange.png' },
  { name: 'UAF-Africa', href: 'https://www.uaf-africa.org/', focus: 'Women & Youth Rights', logo: '/assets/partners/uaf-africa.png' },
  { name: 'Safaricom Foundation', href: 'https://www.safaricomfoundation.org/', focus: 'Community & Tech', logo: '/assets/partners/safaricom-foundation.png' },
  { name: 'Metis Collective', href: 'https://www.metiscollective.org/', focus: 'Education Innovation', logo: '/assets/partners/metis-collective.png' },
  { name: 'Mighty Ally', href: 'https://mightyally.org/', focus: 'Social Impact', logo: '/assets/partners/mighty-ally.png' },
  { name: 'EdTech Hub', href: 'https://edtechhub.org/', focus: 'Learning Research', logo: '/assets/partners/edtech-hub.png' },
  { name: 'Empow-Her', href: 'https://empow-her.com/', focus: 'Women Empowerment', logo: '/assets/partners/empow-her.png' },
  { name: 'AT Innovate Now', href: 'https://atinnovatenow.com/', focus: 'Assistive Technology', logo: '/assets/partners/at-innovate-now.png' },
  { name: 'The Pollination Project', href: 'https://thepollinationproject.org/', focus: 'Grassroots Seed Grant', logo: '/assets/partners/pollination-project.png' },
]
