export const projects = [
  {
    slug: 'repoready',
    title: 'RepoReady',
    year: '2026',
    status: 'In progress',
    badge: 'Personal project · MERN',
    tagline: 'Know your code before you defend it.',
    summary:
      "An AI-powered platform that analyzes a user's GitHub repository and prepares them to defend that project in technical interviews.",
    role: 'Design and development (full-stack)',
    stack: [
      'React',
      'Vite',
      'Tailwind CSS v4 (JavaScript/JSX)',
      'Node.js',
      'Express',
      'MongoDB',
      'GitHub OAuth',
      'Gemini',
      'Groq',
      'OpenAI',
    ],
    object: {
      image: null, // TODO: supply /objects/repoready.webp
      label: 'Laptop & interview card',
    },
    brief:
      'Repo analysis, X-Ray view, interview practice, repositories page, landing page with a color-shifting background, glass navbar that changes on scroll, layered window-card product showcase, cream light theme, responsive from mobile to desktop.',
    decisions: [
      {
        title: 'reactbits.dev-inspired landing',
        description:
          'Color-shifting background paired with a layered window-card product showcase.',
      },
      {
        title: 'Transparent-to-glass navbar',
        description:
          'Navigation bar transitions smoothly from transparent to a glass surface on scroll.',
      },
      {
        title: 'Mobile-first responsive layouts',
        description:
          'Layouts redesigned from phone to desktop so every analysis view stays readable.',
      },
    ],
    gallery: [], // TODO: screenshots (landing, analysis, X-Ray, interview, repositories)
    links: {
      live: 'https://repoready-beryl.vercel.app',
      liveComingSoon: false,
      github: 'https://github.com/Ankitjha9732/REPOREADY',
    },
    alsoBuilt: false,
    prev: 'restroorder',
    next: 'english-sathi',
  },
  {
    slug: 'english-sathi',
    title: 'English Sathi',
    year: '2026',
    status: 'In development',
    badge: 'Personal project · Full-stack',
    tagline: 'Read, translate and practise English in one place.',
    summary:
      'A local-first English learning web app with a book reader (TXT and text-based PDF), an English–Hindi translation sidebar, and a practice hub with speaking, writing, flashcards, quizzes and conversation roleplay.',
    role: 'Design and development (full-stack)',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'SQLite',
    ],
    object: {
      image: null,
      label: 'Open book & translator',
    },
    gallery: [],
    links: {
      live: null,
      github: 'https://github.com/Ankitjha9732/English-Sathi',
    },
    alsoBuilt: false,
    prev: 'repoready',
    next: 'kashied',
  },
  {
    slug: 'kashied',
    title: 'KashiED',
    year: '2026',
    status: 'Prototype',
    badge: 'Client prototype · Showcase demo',
    tagline:
      'International curriculum prep, skill courses and school partnerships on one website.',
    summary:
      "A website prototype built for an early-stage edtech startup's showcase. Students can choose IGCSE or IB and browse courses in a clean dashboard, or explore skill courses such as AI & ML, finance and public speaking. Schools can pick the IB or IGCSE association they want and send an enquiry. It is a frontend-only demo with sample content, designed to show the concept, the user flows and the look of the product.",
    role: 'Frontend design and development',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    object: {
      image: null, // TODO: supply /objects/kashied.webp
      label: 'Book & globe',
    },
    brief:
      'Home with "For Schools" and "For Students" paths; skill workshops for Indian schools (AI, finance, public speaking, managerial skills); organized IB and IGCSE content for students with sample cards and a waitlist form; a contact form for school leads and student signups.',
    flows: [
      {
        title: 'Curriculum choice',
        description:
          'Choose IGCSE or IB, then navigate into a course dashboard and course view pages.',
      },
      {
        title: 'Skill catalog',
        description:
          'Browse skill courses as cards, then open a course to see its dashboard and course page.',
      },
      {
        title: 'School enquiry',
        description:
          'Choose IB or IGCSE association, then proceed to an enquiry page with a form.',
      },
    ],
    decisions: [
      {
        title: 'Sky-blue academic theme',
        description:
          'Liquid-glass option cards and a calm academic palette tailored for students and schools.',
      },
      {
        title: 'Minimal course dashboard',
        description:
          'Dedicated "View course" page with waitlist and enquiry forms.',
      },
      {
        title: 'Honest demo framing',
        description:
          'No invented ratings or tutor claims since it is a frontend-only showcase demo.',
      },
    ],
    whatsNext: 'MERN backend integration.',
    gallery: [], // TODO: screenshots (landing, flow cards, dashboard, course page, enquiry page) — confirm client permission
    links: {
      live: 'https://kashied-frontend.vercel.app/',
      github: null, // TODO: GitHub URL
    },
    alsoBuilt: false,
    prev: 'english-sathi',
    next: 'syllabus-tracker',
  },
  {
    slug: 'syllabus-tracker',
    title: 'Syllabus Tracker',
    year: '2025',
    status: 'Demo',
    badge: 'Personal project · Frontend',
    tagline: 'Topic and subtopic progress tracking with an interactive dashboard.',
    summary:
      'A responsive syllabus and progress tracker with topic and subtopic status management, visual progress indicators, an interactive dashboard and an animated interface.',
    role: 'Design and development',
    stack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Axios',
      'Framer Motion',
    ],
    object: {
      image: null, // TODO: supply /objects/syllabus-tracker.webp
      label: 'Notebook & checklist',
    },
    gallery: [], // TODO: screenshots
    links: {
      live: 'https://syllabus-tracker-beta.vercel.app/',
      github: 'https://github.com/Ankitjha9732/SYLLABUS-TRACKER',
    },
    alsoBuilt: false,
    prev: 'kashied',
    next: 'restroorder',
  },
  {
    slug: 'restroorder',
    title: 'RestroOrder',
    year: '2025',
    status: 'Demo',
    badge: 'Personal project · Full-stack',
    tagline: 'QR-based table ordering with real-time kitchen updates.',
    summary:
      'A full-stack restaurant ordering platform with QR-based table ordering, digital menus, cart management and order placement. REST APIs with MongoDB persistence, real-time order updates through Socket.IO, and an admin interface for order management.',
    role: 'Full-stack design and development',
    stack: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Socket.IO',
    ],
    object: {
      image: null, // TODO: supply /objects/restroorder.webp
      label: 'QR table tent',
    },
    gallery: [], // TODO: screenshots (menu, cart, admin orders)
    links: {
      live: 'https://restro-order-new.vercel.app/',
      github: 'https://github.com/Ankitjha9732/restro-order-new',
    },
    alsoBuilt: true,
    prev: 'syllabus-tracker',
    next: 'repoready',
  },
]

export const featuredProjects = projects.filter((p) => !p.alsoBuilt)
export const alsoBuiltProjects = projects.filter((p) => p.alsoBuilt)

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug) || null
}
