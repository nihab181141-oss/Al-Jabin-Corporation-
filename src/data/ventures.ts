export type VentureId =
  | 'floraxen-labs'
  | 'lumora-studio'
  | 'medprofile-bangladesh'
  | 'felow-webstar'
  | 'sable'
  | 'al-jabin-publications';

export interface VentureFocusItem {
  title: string;
  description: string;
}

export interface Venture {
  id: VentureId;
  number: string;
  name: string;
  url: string;
  logoPath: string;
  industry: string;
  overview: string;
  detailedNarrative: string[];
  whoItServes: string;
  strategicRole: string;
  focus: VentureFocusItem[];
  ctaLabel: string;
  cardTheme: 'forest' | 'crimson' | 'cream' | 'offwhite';
  gridSpan: string;
}

export const FOUNDER = {
  name: 'Nihab Al Mahjabin',
  position: 'Founder & CEO',
  portfolioUrl: 'https://nihab-al-mahjabin.vercel.app',
  description:
    'Nihab Al Mahjabin leads the vision and strategic direction of Al Jabin Corporation, focusing on venture development, entrepreneurship, and the growth of its portfolio.',
  stewardshipDetails:
    'In this role, leadership centers on identifying practical industry opportunities, guiding each independent venture’s direction, maintaining clear operational purpose across the group, and building partnerships that support sustainable long-term development.',
};

export const VENTURES: Venture[] = [
  {
    id: 'floraxen-labs',
    number: '01',
    name: 'Floraxen Labs',
    url: 'https://floraxenlabs.vercel.app/',
    logoPath: '/assets/brands/floraxen-labs-logo.svg',
    industry: 'Technology & Digital Solutions',
    overview:
      'Floraxen Labs is a digital solutions venture focused on website development, digital experiences, business automation, custom business systems, and AI-powered solutions.',
    detailedNarrative: [
      'Floraxen Labs serves as the dedicated technology and software engineering arm within the Al Jabin Corporation portfolio. Rather than offering generic one-size-fits-all templates, it builds tailored digital infrastructure designed around how modern businesses actually operate.',
      'From public-facing websites that clearly communicate a brand’s value to internal CRM platforms, workflow automation, and AI-assisted tools, Floraxen Labs helps organizations replace fragmented manual processes with cohesive, dependable digital systems.',
    ],
    whoItServes:
      'Growing businesses, organizations, and entrepreneurs seeking custom websites, workflow automation, internal management systems, or practical AI integration.',
    strategicRole:
      'Anchors Al Jabin Corporation’s technical capability by developing scalable software, automation, and web infrastructure.',
    focus: [
      {
        title: 'Website Development',
        description:
          'Custom-built websites structured for clarity, speed, responsiveness, and dependable performance across devices.',
      },
      {
        title: 'Digital Solutions',
        description:
          'End-to-end digital products and web platforms tailored to solve specific operational or customer-facing challenges.',
      },
      {
        title: 'Business Automation',
        description:
          'Streamlining repetitive workflows, intake processes, and routine operations to reduce manual overhead and errors.',
      },
      {
        title: 'Custom CRM & Business Systems',
        description:
          'Bespoke internal tools and customer relationship systems built around each organization’s specific workflow rather than rigid off-the-shelf software.',
      },
      {
        title: 'AI-Powered Solutions',
        description:
          'Practical integration of modern AI capabilities into business tools and user experiences where intelligent assistance adds clear value.',
      },
    ],
    ctaLabel: 'Visit Floraxen Labs',
    cardTheme: 'forest',
    gridSpan: 'md:col-span-2 lg:col-start-1 lg:col-span-8 lg:row-start-1 lg:row-span-1',
  },
  {
    id: 'lumora-studio',
    number: '02',
    name: 'Lumora Studio',
    url: 'https://lumorastudio-two.vercel.app/',
    logoPath: '/assets/brands/lumora-studio-logo.svg',
    industry: 'Creative & Digital Services',
    overview:
      'Lumora Studio is a creative digital venture focused on modern digital experiences, creative solutions, professional online identities, and digital brand presentation.',
    detailedNarrative: [
      'Lumora Studio addresses the visual and experiential side of building a credible presence online. It focuses on how brands, creators, and businesses are perceived from the very first interaction.',
      'By combining modern visual design with purposeful digital presentation, Lumora Studio helps translate core ideas into clear, memorable online identities that stand apart in crowded markets.',
    ],
    whoItServes:
      'Businesses, professionals, and independent initiatives looking to establish or elevate their digital identity and visual brand presentation.',
    strategicRole:
      'Provides creative direction, visual storytelling, and digital brand presentation across the broader entrepreneurial ecosystem.',
    focus: [
      {
        title: 'Modern Digital Experiences',
        description:
          'Thoughtfully designed web interfaces and interactive digital touchpoints that prioritize clarity, usability, and visual coherence.',
      },
      {
        title: 'Creative Solutions',
        description:
          'Tailored design thinking and creative problem-solving crafted to match each project’s distinct voice and audience.',
      },
      {
        title: 'Professional Online Identities',
        description:
          'Structured digital profiles and web presences that help individuals and organizations present themselves with confidence.',
      },
      {
        title: 'Digital Brand Presentation',
        description:
          'Consistent visual framing, messaging alignment, and aesthetic direction across digital channels.',
      },
    ],
    ctaLabel: 'Visit Lumora Studio',
    cardTheme: 'crimson',
    gridSpan: 'lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-2',
  },
  {
    id: 'medprofile-bangladesh',
    number: '03',
    name: 'MedProfile Bangladesh',
    url: 'https://medprofile-bangladesh.vercel.app/',
    logoPath: '/assets/brands/medprofile-bangladesh-logo.svg',
    industry: 'Healthcare Digital Identity',
    overview:
      'MedProfile Bangladesh focuses on helping doctors establish professional digital identities through dedicated personal portfolio websites.',
    detailedNarrative: [
      'Patients and colleagues increasingly look online first when verifying credentials, chamber details, or areas of medical specialization. Relying solely on scattered social media posts makes accurate professional information difficult to find.',
      'MedProfile Bangladesh addresses this gap by giving medical professionals dedicated, well-organized personal portfolio websites designed specifically around clinical credibility, clear information structure, and dignified online presentation.',
    ],
    whoItServes:
      'Physicians, medical specialists, and healthcare practitioners seeking an organized, trustworthy personal presence online.',
    strategicRole:
      'Extends Al Jabin Corporation into sector-specific digital identity, bringing structured web presence to the healthcare community.',
    focus: [
      {
        title: 'Doctor Portfolio Websites',
        description:
          'Dedicated personal websites organized around medical specialization, qualifications, consultation details, and professional background.',
      },
      {
        title: 'Professional Digital Identity',
        description:
          'Clear, reliable online profiles that give patients and peers a single accurate place to learn about a practitioner.',
      },
      {
        title: 'Digital Branding for Medical Professionals',
        description:
          'Respectful, authoritative visual presentation tailored specifically to the expectations of healthcare communication.',
      },
      {
        title: 'Online Professional Presence',
        description:
          'Accessible web architecture that keeps essential practice and profile information easy to reach across desktop and mobile devices.',
      },
    ],
    ctaLabel: 'Visit MedProfile Bangladesh',
    cardTheme: 'cream',
    gridSpan: 'lg:col-start-1 lg:col-span-4 lg:row-start-2 lg:row-span-2',
  },
  {
    id: 'felow-webstar',
    number: '04',
    name: 'FeLoW WebStaR',
    url: 'https://felow-webstar.vercel.app/',
    logoPath: '/assets/brands/felow-webstar-logo.svg',
    industry: 'Education Technology',
    overview:
      'FeLoW WebStaR is an education-focused platform designed to connect students, guardians, and tutors through accessible tutor discovery and tuition opportunities.',
    detailedNarrative: [
      'Finding the right academic support often relies on fragmented word-of-mouth or informal channels where expectations and subject needs are unclear. Both families seeking guidance and qualified tutors looking for meaningful teaching opportunities face unnecessary friction.',
      'FeLoW WebStaR simplifies this connection by offering an accessible education platform centered on transparent tutor discovery, organized tuition opportunities, and direct communication between students, guardians, and educators.',
    ],
    whoItServes:
      'Students seeking academic guidance, guardians searching for dependable tutors, and educators looking for tuition opportunities.',
    strategicRole:
      'Represents Al Jabin Corporation’s commitment to accessible education technology and practical community-level platforms.',
    focus: [
      {
        title: 'Tutor Discovery',
        description:
          'Clear pathways for students and guardians to discover suitable tutors aligned with subject needs and learning goals.',
      },
      {
        title: 'Tuition Opportunities',
        description:
          'Structured listings and discovery tools that help qualified tutors connect with real teaching requests.',
      },
      {
        title: 'Student & Guardian Support',
        description:
          'User-friendly navigation designed to make searching for academic support straightforward for families and learners.',
      },
      {
        title: 'Direct Tutor Connections',
        description:
          'Reducing unnecessary intermediaries so learners, guardians, and tutors can coordinate educational arrangements efficiently.',
      },
    ],
    ctaLabel: 'Visit FeLoW WebStaR',
    cardTheme: 'offwhite',
    gridSpan: 'lg:col-start-5 lg:col-span-4 lg:row-start-2 lg:row-span-1',
  },
  {
    id: 'sable',
    number: '05',
    name: 'SABLE',
    url: 'https://sable-for-cv.netlify.app/',
    logoPath: '/assets/brands/sable-logo.svg',
    industry: 'Career Technology & Digital Tools',
    overview:
      'SABLE is a free AI-powered CV creation platform designed to help students, fresh graduates, and first-time job seekers create professional CVs.',
    detailedNarrative: [
      'Many capable students and fresh graduates struggle at the very first step of entering the workforce—not from a lack of potential, but because formatting, structuring, and articulating a clear CV can be intimidating without paid tools or career coaching.',
      'SABLE removes that barrier by providing a free, AI-assisted CV building platform built specifically around the needs of early-career applicants, helping them organize their education, projects, and skills into polished, employer-ready documents.',
    ],
    whoItServes:
      'University students, recent graduates, and first-time job seekers preparing to apply for internships or entry-level roles.',
    strategicRole:
      'Delivers accessible career-readiness technology within the portfolio, pairing AI utility with real-world student empowerment.',
    focus: [
      {
        title: 'AI-Assisted CV Creation',
        description:
          'Guided, AI-supported drafting and structuring that helps first-time applicants express their experience clearly and concisely.',
      },
      {
        title: 'Professional CV Building',
        description:
          'Clean, well-proportioned layouts designed for readability so recruiters and hiring managers can scan key qualifications effortlessly.',
      },
      {
        title: 'Career Preparation',
        description:
          'Practical tooling focused on helping emerging talent step into internship and job applications with greater confidence.',
      },
      {
        title: 'Student Career Resources',
        description:
          'Free, low-friction access tailored specifically around the constraints and needs of students and fresh graduates.',
      },
    ],
    ctaLabel: 'Visit SABLE',
    cardTheme: 'crimson',
    gridSpan: 'lg:col-start-5 lg:col-span-4 lg:row-start-3 lg:row-span-1',
  },
  {
    id: 'al-jabin-publications',
    number: '06',
    name: 'Al Jabin Publications',
    url: 'https://al-jabin-publications.vercel.app/',
    logoPath: '/assets/brands/al-jabin-publications-logo.svg',
    industry: 'Publishing & Digital Publishing',
    overview:
      'Al Jabin Publications is a publishing venture focused on digital publications, e-books, educational resources, and informational content.',
    detailedNarrative: [
      'Al Jabin Publications brings structured editorial publishing into a digital-first format, making written knowledge, learning guides, and informational works easy to access across devices.',
      'By focusing on clear presentation, practical educational material, and accessible digital distribution, it complements the group’s education and career ventures with lasting written resources.',
    ],
    whoItServes:
      'Readers, independent learners, and students seeking structured digital publications, e-books, and educational reading materials.',
    strategicRole:
      'Establishes Al Jabin Corporation’s footprint in knowledge publishing, educational resources, and long-form digital content.',
    focus: [
      {
        title: 'Digital Publishing',
        description:
          'End-to-end preparation and distribution of structured digital works built for comfortable on-screen reading.',
      },
      {
        title: 'E-books',
        description:
          'Portable digital books covering educational topics, practical guides, and informational subjects.',
      },
      {
        title: 'Educational Publications',
        description:
          'Curated learning resources designed to support study, skill building, and accessible self-education.',
      },
      {
        title: 'Digital Content',
        description:
          'Clear, reader-centered informational writing organized for enduring reference and broad accessibility.',
      },
    ],
    ctaLabel: 'Visit Al Jabin Publications',
    cardTheme: 'forest',
    gridSpan: 'md:col-span-2 lg:col-start-9 lg:col-span-4 lg:row-start-3 lg:row-span-1',
  },
];

export const APPROACH_PRINCIPLES = [
  {
    number: '01',
    title: 'Innovation',
    summary: 'Exploring ideas and developing practical solutions.',
    detail:
      'Every venture begins with a clear real-world problem—whether streamlining business workflows, organizing medical profiles, or making CV creation accessible—and applies modern digital tools thoughtfully to solve it.',
  },
  {
    number: '02',
    title: 'Entrepreneurship',
    summary: 'Building independent ventures with clear business purposes.',
    detail:
      'Rather than forcing diverse initiatives under one rigid product line, each venture maintains its own identity, audience focus, and operational direction tailored to its specific industry.',
  },
  {
    number: '03',
    title: 'Collaboration',
    summary: 'Creating meaningful opportunities through partnerships and shared efforts.',
    detail:
      'We value open dialogue with strategic partners, organizations, domain specialists, and entrepreneurs who share an interest in building useful platforms and enduring digital initiatives.',
  },
  {
    number: '04',
    title: 'Long-Term Growth',
    summary: 'Developing sustainable business foundations and exploring future opportunities.',
    detail:
      'Growth across the portfolio is approached steadily—prioritizing product usefulness, clear positioning, adaptability to evolving needs, and strong foundations over short-term hype.',
  },
];

export const COLLABORATION_PATHS = [
  {
    title: 'Strategic & Business Partnerships',
    description:
      'Organizations and business leaders interested in joint initiatives, cross-industry collaboration, or long-term venture development.',
  },
  {
    title: 'Venture-Specific Engagement',
    description:
      'Teams or professionals looking to work directly with Floraxen Labs, Lumora Studio, MedProfile Bangladesh, FeLoW WebStaR, SABLE, or Al Jabin Publications.',
  },
  {
    title: 'Entrepreneurial & Institutional Dialogue',
    description:
      'Educators, healthcare groups, founders, and prospective investors seeking to understand Al Jabin Corporation’s portfolio direction.',
  },
];
