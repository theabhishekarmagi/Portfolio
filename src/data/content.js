export const EMAIL = 'theabhishekar@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/theabhishekar-m/';

// pad: white space around each mark, as a share of the tile, so all five look the same size.
export const socials = [
  { name: 'Instagram', icon: '/assets/instagram.png', href: 'https://www.instagram.com/theabhishekar/', pad: 0.2 },
  { name: 'LinkedIn', icon: '/assets/linkedin.png', href: LINKEDIN, pad: 0.17 },
  { name: 'GitHub', icon: '/assets/github.png', href: 'https://github.com/theabhishekarmagi', pad: 0.19 },
  { name: 'Figma', icon: '/assets/figma.svg', href: 'https://www.figma.com/@theabhishekar', pad: 0.17 },
  { name: 'Email', icon: '/assets/gmail.png', href: `mailto:${EMAIL}`, pad: 0.17 },
];

export const projects = [
  {
    id: 'gitlayer',
    name: 'GitLayer',
    file: 'gitlayer.fig',
    icon: '/assets/gitlayer.png',
    tagline: 'git, but for your figma canvas',
    href: 'https://www.figma.com/community/plugin/1677610986953606677/gitlayer',
    cta: 'open in figma',
    body: [
      "GitLayer is a Figma plugin that brings a Git-style version control workflow (branch, commit, merge, delete branch) directly into the Figma canvas, backed by the user's own GitHub, GitLab, or Bitbucket account.",
      "It's an alternative to Figma's own linear version history, and to its native Branching feature, which is limited to Organization.",
    ],
  },
  {
    id: 'drawio',
    name: 'Draw.io → Figma',
    file: 'drawio-to-figma.fig',
    icon: '/assets/drawio_figma.png',
    tagline: 'diagrams in, editable layers out',
    href: 'https://www.figma.com/community/plugin/1611229062201086448/draw-io-to-figma',
    cta: 'open in figma',
    body: [
      'Draw.io to Figma lets you seamlessly import your Draw.io SVG files directly into Figma as fully editable layers.',
      "Whether you're migrating diagrams, system architectures, flowcharts, or wireframes, it converts your shapes, connectors, and text into native Figma nodes so you can continue designing without starting from scratch.",
    ],
  },
  {
    id: 'gitdesk',
    name: 'GitDesk',
    file: 'gitdesk.app',
    icon: '/assets/gitdesk_icon.png',
    tagline: 'your github account, as a private cloud drive',
    href: 'https://github.com/theabhishekarmagi/GitDesk',
    cta: 'view on github',
    body: [
      'GitDesk is private cloud storage powered by your own GitHub account. It lives on your own local system, giving you data privacy and security.',
    ],
  },
  {
    id: 'tworks',
    name: 'T-Works',
    file: 'tworks-erp-crm.app',
    icon: '/assets/tworks_clean.png',
    tagline: 'an ERP & CRM system',
    private: true,
    body: [
      'Designed to improve the internal workflow, and custom developed for handling multiple workflows at a time.',
    ],
  },
  {
    id: 'dsr',
    name: 'DSR',
    file: 'dream-start-rise.app',
    icon: '/assets/dreamstartrise.png',
    tagline: 'a home for innovation ideas',
    private: true,
    body: [
      'A full end-to-end PaaS application that enables users to post innovation ideas with proper documentation journals for collaborative review and feedback.',
      'Innovators can share ideas publicly and receive community reviews, fostering a culture of innovation and knowledge sharing.',
    ],
  },
];

export const experience = [
  {
    company: 'Chaiomi',
    icon: '/assets/chaiomi.png',
    href: 'https://www.chaiomi.com',
    meta: 'Full-time · Dec 2026 – Present · Hyderabad, Telangana',
    current: true,
    tint: 'yellow',
    about: 'Chaiomi builds OMI, a robotic brewing platform that uses AI to personalise every cup of chai and coffee.',
    roles: [
      {
        title: 'Lead Software Engineer',
        points: [
          "I build Chaiomi's software and the AI behind the system.",
          'I work across the whole software side of the product, end to end.',
        ],
      },
    ],
  },
  {
    company: 'T-Works',
    icon: '/assets/tworks_clean.png',
    tint: 'blue',
    meta: 'Jun 2025 – Nov 2026 · 1 yr 6 mos · Hyderabad, Telangana',
    roles: [
      {
        title: 'SDE Trainee',
        points: [
          'Designed and implemented an ERP and CRM system.',
          'Improved pipeline resilience by designing liveness probes that detect hung file processors and automatically restart them, reducing stuck-job incidents and manual intervention.',
          'Built end-to-end observability by implementing OpenObserve for centralised logs, metrics, and traces, giving the team faster detection and root-cause analysis in production.',
        ],
      },
      {
        title: 'SDE Intern',
        points: [
          'Engineered an automated MoU/NDA processing system with secure ID verification and digital e-signatures, reducing document turnaround time and manual dependency.',
        ],
      },
    ],
  },
  {
    company: 'Dream Start Rise',
    icon: '/assets/dreamstartrise.png',
    tint: 'orange',
    meta: 'Apprenticeship',
    roles: [
      {
        title: 'Software Developer',
        points: [
          'Developed a full end-to-end PaaS application that enables users to post innovation ideas with proper documentation journals for collaborative review and feedback.',
          'Built a comprehensive platform where innovators can share ideas publicly and receive community reviews, fostering a culture of innovation and knowledge sharing.',
        ],
      },
    ],
  },
];

export const education = [
  {
    school: 'Vignana Bharathi Institute of Technology',
    degree: 'Bachelor of Technology, Computer Science & Engineering (Data Science)',
    period: '2022 – 2026',
  },
  { school: 'Sri Chaitanya Jr College', degree: 'Intermediate, Junior College (MPC)', period: '2020 – 2022' },
  { school: 'Sadha Shiva International School', degree: 'X, High School', period: '2019 – 2020' },
];

export const lifeTools = [
  { name: 'Wispr Flow', icon: '/assets/wispr_flow.png', desc: 'The dictation tool that I use every 40 seconds', link: 'https://www.flowvoice.ai/' },
  { name: 'Mobbin', icon: '/assets/mobbin.png', desc: 'Design inspiration tool that I use', link: 'https://mobbin.com/' },
  { name: 'Claude Code', icon: '/assets/claude_code.png', desc: 'My preferred AI coding agent', link: 'https://claude.ai/' },
  { name: 'Cursor', icon: '/assets/cursor.png', desc: 'What I use for code editing', link: 'https://cursor.com/' },
];

export const appTools = [
  { name: 'Convex', icon: '/assets/convex.png', desc: 'The backend platform I use', link: 'https://www.convex.dev/' },
  { name: 'Supabase', icon: '/assets/supabase.png', desc: 'Another backend I use', link: 'https://supabase.com/' },
  { name: 'PostHog', icon: '/assets/posthog.png', desc: 'The analytics platform I use', link: 'https://posthog.com/' },
  { name: 'OpenRouter', icon: '/assets/openrouter.png', desc: 'The service I use to call LLMs', link: 'https://openrouter.ai/' },
  { name: 'Vercel', icon: '/assets/vercel.png', desc: 'Where I host frontend websites', link: 'https://vercel.com/' },
  { name: 'Render', icon: '/assets/render.png', desc: 'Where I host backend websites', link: 'https://render.com/' },
  { name: 'Swift', icon: '/assets/swift.png', desc: 'What I use for iOS apps', link: 'https://developer.apple.com/swift/' },
  { name: 'React', icon: '/assets/react.png', desc: 'The framework I use for web development', link: 'https://react.dev/' },
  { name: 'Electron', icon: '/assets/electron_clean.png', desc: 'The framework I use for desktop apps', link: 'https://www.electronjs.org/' },
];

export const BLOG_URL = 'https://hypnotic-doll-337.notion.site/Welcome-to-my-blog-173564a777cc834b8aab814bc3c00870';
