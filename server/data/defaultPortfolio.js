/**
 * Default starter portfolio data seeded automatically on first launch
 * or when the owner chooses "Reset to Default Template" inside Admin Mode.
 */
export function createDefaultPortfolio() {
  const now = new Date().toISOString();

  return {
    version: 1,
    updatedAt: now,
    profile: {
      name: 'Aarav Mehta',
      initials: 'AM',
      role: 'Full-Stack Web Developer & Product Engineer',
      shortBio:
        'I build fast, responsive, and user-centric web applications that transform complex workflows into clean digital products.',
      aboutBio:
        'Passionate about modern web engineering, scalable backend architectures, and intuitive interfaces. Over the past 3+ years, I have partnered with startups and creators to launch production websites, SaaS dashboards, and interactive digital experiences.',
      availability: 'Available for Freelance & Full-Time Roles',
      location: 'Bengaluru, India',
      photoUrl: '',
      resumeUrl: '',
      highlights: [
        { id: 'hl-1', label: 'Years Experience', value: '3+' },
        { id: 'hl-2', label: 'Websites Shipped', value: '24+' },
        { id: 'hl-3', label: 'Happy Clients', value: '18+' },
      ],
    },
    services: [
      {
        id: 'srv-1',
        title: 'Full-Stack Web Applications',
        icon: 'code',
        description:
          'End-to-end web apps built with React, TypeScript, and Node.js—from responsive UI to secure REST APIs and databases.',
        deliverables: ['Custom Frontend & Backend', 'Auth & Role Security', 'Database Architecture'],
      },
      {
        id: 'srv-2',
        title: 'Responsive UI/UX Engineering',
        icon: 'layout',
        description:
          'Pixel-sharp, mobile-first interfaces with dark/light theming, smooth micro-interactions, and accessible components.',
        deliverables: ['Mobile-First Design', 'Design Systems', 'WCAG Accessibility'],
      },
      {
        id: 'srv-3',
        title: 'Backend APIs & Cloud Sync',
        icon: 'server',
        description:
          'Reliable, well-documented APIs with PostgreSQL, Supabase, or Firebase integrations designed for speed and durability.',
        deliverables: ['REST / GraphQL APIs', 'Cloud Storage & Auth', 'Automated Backups'],
      },
      {
        id: 'srv-4',
        title: 'Speed & SEO Optimization',
        icon: 'zap',
        description:
          'Auditing and upgrading existing websites for Core Web Vitals, clean semantic markup, and search discoverability.',
        deliverables: ['Lighthouse 95+ Audits', 'Bundle Optimization', 'Technical SEO'],
      },
    ],
    skills: [
      { id: 'sk-1', name: 'React / Next.js', category: 'Frontend', level: 95 },
      { id: 'sk-2', name: 'TypeScript', category: 'Frontend', level: 92 },
      { id: 'sk-3', name: 'Tailwind CSS', category: 'Frontend', level: 94 },
      { id: 'sk-4', name: 'HTML5 & CSS3', category: 'Frontend', level: 96 },
      { id: 'sk-5', name: 'Node.js & Express', category: 'Backend', level: 90 },
      { id: 'sk-6', name: 'REST APIs & Auth', category: 'Backend', level: 88 },
      { id: 'sk-7', name: 'PostgreSQL / Supabase', category: 'Database & Cloud', level: 86 },
      { id: 'sk-8', name: 'Firebase', category: 'Database & Cloud', level: 82 },
      { id: 'sk-9', name: 'Git & GitHub Actions', category: 'Tools & Design', level: 90 },
      { id: 'sk-10', name: 'Figma to Code', category: 'Tools & Design', level: 85 },
    ],
    projects: [
      {
        id: 'proj-1',
        title: 'PulseBoard Analytics SaaS',
        category: 'SaaS Web App',
        year: '2026',
        featured: true,
        shortDescription:
          'Real-time revenue, retention, and funnel analytics platform for early-stage B2B startups.',
        problem:
          'Founders had to combine 4 disconnected spreadsheets every week just to see MRR churn and activation trends.',
        solution:
          'Engineered a unified React + Node.js dashboard with automated Stripe/CSV ingestion, role-based views, and sub-second chart filtering.',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
        liveUrl: 'https://example.com/pulseboard',
        githubUrl: 'https://github.com/example/pulseboard',
        thumbnailUrl: '',
      },
      {
        id: 'proj-2',
        title: 'QuickCart Storefront Engine',
        category: 'E-Commerce',
        year: '2025',
        featured: true,
        shortDescription:
          'Headless e-commerce website featuring instant search, dynamic cart state, and streamlined checkout.',
        problem:
          'The client’s legacy storefront took 6+ seconds to load on 4G mobile networks, causing a 42% checkout drop-off.',
        solution:
          'Rebuilt with modular code-splitting, optimistic cart updates, and edge-cached product pages—cutting load time under 1.2s.',
        techStack: ['Vite', 'React', 'Express', 'Stripe API', 'Redis'],
        liveUrl: 'https://example.com/quickcart',
        githubUrl: 'https://github.com/example/quickcart',
        thumbnailUrl: '',
      },
      {
        id: 'proj-3',
        title: 'MediSlot Clinic Booking Portal',
        category: 'Healthcare Portal',
        year: '2025',
        featured: false,
        shortDescription:
          'Online doctor scheduling, digital prescriptions, and automated appointment reminders.',
        problem:
          'Local clinics managed patient bookings via phone calls and paper registers, resulting in frequent double-bookings.',
        solution:
          'Created a mobile-friendly slot picker with real-time lock checks, doctor calendars, and automated WhatsApp/email alerts.',
        techStack: ['TypeScript', 'React', 'Supabase', 'Tailwind CSS'],
        liveUrl: 'https://example.com/medislot',
        githubUrl: 'https://github.com/example/medislot',
        thumbnailUrl: '',
      },
      {
        id: 'proj-4',
        title: 'DevDocs Studio',
        category: 'Developer Tool',
        year: '2024',
        featured: false,
        shortDescription:
          'Interactive API documentation builder with live request runner and markdown export.',
        problem:
          'Small engineering teams struggled to keep static API docs aligned with evolving backend endpoints.',
        solution:
          'Built a live OpenAPI-powered playground with dark/light mode, instant endpoint search, and one-click code snippets.',
        techStack: ['React', 'Node.js', 'OpenAPI', 'Monaco Editor'],
        liveUrl: 'https://example.com/devdocs',
        githubUrl: 'https://github.com/example/devdocs',
        thumbnailUrl: '',
      },
    ],
    timeline: [
      {
        id: 'tl-1',
        type: 'experience',
        title: 'Full-Stack Software Engineer',
        organization: 'NovaStack Labs',
        location: 'Bengaluru (Hybrid)',
        startDate: 'Jan 2024',
        endDate: 'Present',
        current: true,
        description:
          'Leading frontend architecture and API development for multi-tenant SaaS products serving 50,000+ monthly active users.',
        highlights: [
          'Reduced dashboard bundle size by 38% and improved Core Web Vitals to 97/100.',
          'Designed reusable component library in TypeScript & Tailwind CSS adopted across 3 product teams.',
        ],
      },
      {
        id: 'tl-2',
        type: 'experience',
        title: 'Frontend Developer',
        organization: 'PixelForge Digital',
        location: 'Remote',
        startDate: 'Jun 2022',
        endDate: 'Dec 2023',
        current: false,
        description:
          'Delivered responsive marketing sites, booking portals, and e-commerce web apps for international clients.',
        highlights: [
          'Shipped 14 production client websites on schedule with 100% mobile responsiveness.',
          'Integrated headless CMS workflows enabling non-technical teams to update content safely.',
        ],
      },
      {
        id: 'tl-3',
        type: 'education',
        title: 'B.Tech in Computer Science & Engineering',
        organization: 'National Institute of Technology',
        location: 'India',
        startDate: '2018',
        endDate: '2022',
        current: false,
        description:
          'Graduated with First Class Honors. Focused on Data Structures, Web Systems, and Database Management.',
        highlights: [
          'Lead Organizer for Annual Campus Web Hackathon (300+ participants).',
          'Published capstone project on accessible browser-based learning tools.',
        ],
      },
    ],
    achievements: [
      {
        id: 'ach-1',
        title: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services',
        date: '2025',
        badge: 'Certification',
        credentialUrl: 'https://aws.amazon.com/certification/',
        description:
          'Validated foundational expertise in cloud architecture, security, storage, and serverless deployments.',
      },
      {
        id: 'ach-2',
        title: 'Winner — National FinTech Web Hackathon',
        issuer: 'DevCon India',
        date: '2024',
        badge: '1st Place',
        credentialUrl: '',
        description:
          'Built an accessible UPI expense-splitting web app in 36 hours out of 180+ competing teams.',
      },
      {
        id: 'ach-3',
        title: 'Meta Front-End Developer Professional Certificate',
        issuer: 'Coursera / Meta',
        date: '2023',
        badge: 'Certification',
        credentialUrl: 'https://coursera.org',
        description:
          'Completed comprehensive specialization covering modern React, UI testing, and responsive design systems.',
      },
    ],
    testimonials: [
      {
        id: 'test-1',
        name: 'Riya Deshmukh',
        role: 'Co-Founder',
        company: 'Finlytic AI',
        rating: 5,
        avatarUrl: '',
        quote:
          'Aarav transformed our rough wireframes into a blazing-fast SaaS dashboard in under three weeks. Communication was crystal clear and every edge case was handled thoughtfully.',
      },
      {
        id: 'test-2',
        name: 'Marcus Chen',
        role: 'Product Manager',
        company: 'QuickCart Retail',
        rating: 5,
        avatarUrl: '',
        quote:
          'Our mobile conversion rate jumped 28% right after launching the new storefront. Clean code, great attention to responsiveness, and zero post-launch regressions.',
      },
      {
        id: 'test-3',
        name: 'Dr. Ananya Nair',
        role: 'Clinic Director',
        company: 'CareFirst Clinics',
        rating: 5,
        avatarUrl: '',
        quote:
          'Our staff went from juggling paper registers to managing 120+ daily appointments effortlessly. The portal is simple enough for everyone to use.',
      },
    ],
    contact: {
      email: 'aarav.mehta@example.com',
      phone: '+91 98765 43210',
      location: 'Bengaluru, India (Open to Remote)',
      responseTime: 'Usually responds within 24 hours',
      socials: {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        twitter: 'https://x.com',
        website: 'https://example.com',
        instagram: '',
        youtube: '',
      },
    },
    settings: {
      siteTitle: 'Aarav Mehta — Full-Stack Developer Portfolio',
      footerNote: 'Designed & engineered for speed, clarity, and effortless updates.',
    },
  };
}
