/* ==========================================================================
   DYNAMIC PERSONAL PORTFOLIO — SUPABASE + NO-CODE ADMIN MODE
   Clean, modular Vanilla JavaScript (works via file:// AND http:// servers)
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. SUPABASE CONFIGURATION
     ------------------------------------------------------------------------ */
  const SUPABASE_CONFIG = {
    url: 'https://pwyypwzmhlpqhmvjwzvo.supabase.co',
    anonKey: 'sb_publishable_zub_DkOOh4Hc-7JTuRzMxA_rEZrDhpD',
    table: 'portfolio_data',
    bucket: 'portfolio-images',
  };

  const STORAGE_KEYS = {
    theme: 'portfolio_theme_v2',
    localCache: 'portfolio_local_cache_v2',
    localMessages: 'portfolio_local_messages_v1',
    pinHash: 'portfolio_admin_pin_hash_v1',
    sessionUnlocked: 'portfolio_admin_unlocked_v1',
    sessionToken: 'portfolio_admin_token_v1',
  };

  const DEFAULT_PIN = 'admin123';

  /* ------------------------------------------------------------------------
     2. DEFAULT PORTFOLIO TEMPLATE
     ------------------------------------------------------------------------ */
  function createDefaultPortfolio() {
    return {
      version: 1,
      updatedAt: new Date().toISOString(),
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
            'End-to-end web apps built with modern frontend frameworks and secure APIs & databases.',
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
            'Reliable APIs with Supabase, PostgreSQL, or Firebase integrations designed for speed and durability.',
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
        { id: 'sk-1', name: 'HTML5 & CSS3', category: 'Frontend', level: 96 },
        { id: 'sk-2', name: 'JavaScript / TypeScript', category: 'Frontend', level: 94 },
        { id: 'sk-3', name: 'React / Next.js', category: 'Frontend', level: 92 },
        { id: 'sk-4', name: 'Tailwind CSS', category: 'Frontend', level: 93 },
        { id: 'sk-5', name: 'Node.js & Express', category: 'Backend', level: 90 },
        { id: 'sk-6', name: 'REST APIs & Auth', category: 'Backend', level: 88 },
        { id: 'sk-7', name: 'Supabase / PostgreSQL', category: 'Database & Cloud', level: 89 },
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
            'Engineered a unified web dashboard with automated CSV/Stripe ingestion, role-based views, and sub-second chart filtering.',
          techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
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
          techStack: ['JavaScript', 'Express', 'Stripe API', 'Redis'],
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
            'Created a mobile-friendly slot picker with real-time lock checks, doctor calendars, and automated alerts.',
          techStack: ['HTML5', 'CSS3', 'Supabase', 'JavaScript'],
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
          techStack: ['JavaScript', 'Node.js', 'OpenAPI', 'CSS3'],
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
            'Designed reusable UI component library adopted across 3 product teams.',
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
            'Integrated cloud CMS workflows enabling non-technical teams to update content safely.',
          ],
        },
        {
          id: 'tl-3',
          type: 'education',
          title: 'B.Tech — Computer Science Engineering',
          organization: 'Maharana Pratap Engineering College, Kanpur',
          board: 'AKTU University, Lucknow',
          location: 'Kanpur, India',
          startDate: '2023',
          endDate: '2027 (Expected)',
          current: true,
          statusOrScore: 'In Progress',
          statusLabel: 'Status',
          description: '',
          highlights: [],
        },
        {
          id: 'tl-4',
          type: 'education',
          title: 'Intermediate — Class XII',
          organization: 'Senior Secondary School',
          board: 'CBSE Board',
          location: 'India',
          startDate: '2022',
          endDate: '2023',
          current: false,
          statusOrScore: '91%',
          statusLabel: 'Score',
          description: '',
          highlights: [],
        },
      ],
      achievements: [
        {
          id: 'ach-lc',
          title: 'LeetCode',
          issuer: 'Arrays, Trees, DP, Graphs',
          date: 'Active',
          badge: 'DSA Platform',
          metricValue: '350+',
          metricLabel: 'Problems Solved',
          proficiency: 72,
          credentialUrl: 'https://leetcode.com',
          description: '',
        },
        {
          id: 'ach-hr',
          title: 'HackerRank',
          issuer: '5-Star Rating — Top performer',
          date: 'Active',
          badge: 'DSA Platform',
          metricValue: '5★',
          metricLabel: 'Problem Solving & C++',
          proficiency: 100,
          credentialUrl: 'https://hackerrank.com',
          description: '',
        },
        {
          id: 'ach-1',
          title: 'AWS Certified Cloud Practitioner',
          issuer: 'Amazon Web Services',
          date: '2025',
          badge: 'Certification',
          metricValue: '',
          metricLabel: '',
          proficiency: null,
          credentialUrl: 'https://aws.amazon.com/certification/',
          description:
            'Validated foundational expertise in cloud architecture, security, storage, and serverless deployments.',
        },
      ],
      leadership: [
        {
          id: 'lead-1',
          title: 'Technical Club Lead & Mentor',
          organization: 'Campus Coding Society',
          period: '2024 – Present',
          description: '',
          highlights: [
            'Coordinated with faculty, administration, and external stakeholders.',
            'Mentored junior students in DSA and competitive programming.',
          ],
        },
        {
          id: 'lead-2',
          title: 'Event Coordinator',
          organization: 'Annual Tech & Cultural Fest',
          period: '2024 – 2025',
          description: '',
          highlights: [
            'Coordinated technical fests and cultural programs.',
            'Guided student teams across coding sprints and project showcases.',
          ],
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

  /* ------------------------------------------------------------------------
     3. APPLICATION STATE & HELPERS
     ------------------------------------------------------------------------ */
  const state = {
    portfolio: createDefaultPortfolio(),
    storage: {
      provider: 'supabase',
      label: 'Supabase Cloud (portfolio_data)',
      persistent: false,
      description: 'Connecting to Supabase...',
    },
    isAdmin: false,
    darkMode: true,
    skillFilter: 'All',
    projectFilter: 'All',
    projectSearch: '',
    timelineFilter: 'all',
    drawerOpen: false,
    activeTab: 'profile',
    editingItemId: null, // 'new' | item.id | null
    saving: false,
    messages: [],
    reviewRating: 5,
  };

  function $(id) {
    return document.getElementById(id);
  }

  function createId(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return `${prefix}-${window.crypto.randomUUID().slice(0, 8)}`;
    }
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function escapeHtml(val) {
    return String(val ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function cleanBullet(text) {
    return String(text ?? '').replace(/^\s*[•\-\*]\s*/, '').trim();
  }

  function safeUrl(url) {
    const str = String(url ?? '').trim();
    if (!str) return '';
    if (
      str.startsWith('/') ||
      str.startsWith('http://') ||
      str.startsWith('https://') ||
      str.startsWith('mailto:') ||
      str.startsWith('tel:') ||
      /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(str)
    ) {
      return str;
    }
    if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(str)) {
      return `https://${str}`;
    }
    return '';
  }

  function normalizePortfolio(input) {
    const defaults = createDefaultPortfolio();
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return defaults;
    }
    const src = input.portfolio && typeof input.portfolio === 'object' ? input.portfolio : input;
    const prof = src.profile && typeof src.profile === 'object' ? src.profile : {};
    const cont = src.contact && typeof src.contact === 'object' ? src.contact : {};
    const soc = cont.socials && typeof cont.socials === 'object' ? cont.socials : {};
    const sett = src.settings && typeof src.settings === 'object' ? src.settings : {};

    return {
      version: 1,
      updatedAt: typeof src.updatedAt === 'string' ? src.updatedAt : new Date().toISOString(),
      profile: {
        ...defaults.profile,
        ...prof,
        highlights: Array.isArray(prof.highlights) ? prof.highlights : defaults.profile.highlights,
      },
      services: Array.isArray(src.services) ? src.services : defaults.services,
      skills: Array.isArray(src.skills) ? src.skills : defaults.skills,
      projects: Array.isArray(src.projects) ? src.projects : defaults.projects,
      timeline: Array.isArray(src.timeline) ? src.timeline : defaults.timeline,
      achievements: Array.isArray(src.achievements) ? src.achievements : defaults.achievements,
      leadership: Array.isArray(src.leadership) ? src.leadership : defaults.leadership,
      testimonials: Array.isArray(src.testimonials) ? src.testimonials : defaults.testimonials,
      contact: {
        ...defaults.contact,
        ...cont,
        socials: { ...defaults.contact.socials, ...soc },
      },
      settings: { ...defaults.settings, ...sett },
    };
  }

  let toastTimer = null;
  function showToast(message, isError = false) {
    const el = $('toast');
    if (!el) return;
    el.textContent = message;
    el.className = isError ? 'toast error' : 'toast';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3600);
  }

  function getSvgIcon(name) {
    const icons = {
      code: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
      layout: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',
      server: '<rect x="2" y="2" width="20" height="8" rx="2"></rect><rect x="2" y="14" width="20" height="8" rx="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line>',
      zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
      globe: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
      smartphone: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line>',
      database: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>',
      sparkles: '<path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5L12 3z"></path>',
    };
    const path = icons[name] || icons.code;
    return `<svg viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="2" style="width:1.35rem;height:1.35rem">${path}</svg>`;
  }

  /* ------------------------------------------------------------------------
     4. SUPABASE REST & STORAGE SERVICE
     ------------------------------------------------------------------------ */
  function buildSupabaseHeaders(key) {
    const headers = { apikey: key };
    // New opaque Supabase keys (sb_publishable_*/sb_secret_*) are not JWTs and
    // should only be sent in `apikey`, while legacy JWT keys also use Bearer auth.
    if (key && !/^sb_(publishable|secret)_/.test(key)) {
      headers.Authorization = `Bearer ${key}`;
    }
    return headers;
  }

  const SupabaseAPI = {
    get headers() {
      return buildSupabaseHeaders(SUPABASE_CONFIG.anonKey);
    },

    async fetchPortfolio() {
      const endpoint = `${SUPABASE_CONFIG.url}/rest/v1/${encodeURIComponent(
        SUPABASE_CONFIG.table
      )}?id=eq.1&select=content`;

      const fetchOpts = { headers: this.headers };
      if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
        fetchOpts.signal = AbortSignal.timeout(8000);
      }
      const res = await fetch(endpoint, fetchOpts);
      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`Supabase read failed (${res.status}): ${errBody}`);
      }
      const rows = await res.json();
      return rows.length > 0 && rows[0].content ? normalizePortfolio(rows[0].content) : null;
    },

    async savePortfolio(portfolioData) {
      const updated = {
        ...normalizePortfolio(portfolioData),
        updatedAt: new Date().toISOString(),
      };

      const endpoint = `${SUPABASE_CONFIG.url}/rest/v1/${encodeURIComponent(
        SUPABASE_CONFIG.table
      )}`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          ...this.headers,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=representation',
        },
        body: JSON.stringify({
          id: 1,
          content: updated,
          updated_at: updated.updatedAt,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`Supabase save failed (${res.status}): ${errBody}`);
      }

      return updated;
    },

    async uploadImage(file) {
      const extMatch = file.name.match(/\.([a-zA-Z0-9]+)$/);
      const ext = (extMatch ? extMatch[1] : 'png').toLowerCase();
      const baseName = file.name
        .replace(/\.[^.]+$/, '')
        .replace(/[^a-zA-Z0-9_-]/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 32)
        .toLowerCase();

      const objectPath = `${Date.now()}-${baseName || 'asset'}-${createId('img')}.${ext}`;
      const uploadUrl = `${SUPABASE_CONFIG.url}/storage/v1/object/${encodeURIComponent(
        SUPABASE_CONFIG.bucket
      )}/${encodeURIComponent(objectPath)}`;

      const res = await fetch(uploadUrl, {
        method: 'POST',
        headers: {
          ...this.headers,
          'Content-Type': file.type || 'application/octet-stream',
          'x-upsert': 'true',
        },
        body: file,
      });

      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`Supabase upload failed (${res.status}): ${errBody}`);
      }

      return `${SUPABASE_CONFIG.url}/storage/v1/object/public/${encodeURIComponent(
        SUPABASE_CONFIG.bucket
      )}/${encodeURIComponent(objectPath)}`;
    },

    async submitMessage(msg) {
      const record = {
        id: createId('msg'),
        name: msg.name.trim(),
        email: msg.email.trim(),
        subject: (msg.subject || 'Portfolio Inquiry').trim(),
        message: msg.message.trim(),
        read: false,
        created_at: new Date().toISOString(),
      };

      const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/portfolio_messages`, {
        method: 'POST',
        headers: {
          ...this.headers,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify(record),
      });

      if (!res.ok) {
        throw new Error(`Message save failed (${res.status})`);
      }

      return {
        ...record,
        createdAt: record.created_at,
      };
    },

    async fetchMessages() {
      const res = await fetch(
        `${SUPABASE_CONFIG.url}/rest/v1/portfolio_messages?select=*&order=created_at.desc`,
        { headers: this.headers }
      );
      if (!res.ok) {
        throw new Error(`Could not load messages (${res.status})`);
      }
      const rows = await res.json();
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        subject: r.subject,
        message: r.message,
        read: Boolean(r.read),
        createdAt: r.created_at,
      }));
    },

    async markMessageRead(id, read) {
      const res = await fetch(
        `${SUPABASE_CONFIG.url}/rest/v1/portfolio_messages?id=eq.${encodeURIComponent(id)}`,
        {
          method: 'PATCH',
          headers: {
            ...this.headers,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ read: Boolean(read) }),
        }
      );
      if (!res.ok) throw new Error('Update failed');
    },

    async deleteMessage(id) {
      const res = await fetch(
        `${SUPABASE_CONFIG.url}/rest/v1/portfolio_messages?id=eq.${encodeURIComponent(id)}`,
        {
          method: 'DELETE',
          headers: this.headers,
        }
      );
      if (!res.ok) throw new Error('Delete failed');
    },
  };

  /* ------------------------------------------------------------------------
     5. AUTHENTICATION & DATA PERSISTENCE ORCHESTRATOR
     ------------------------------------------------------------------------ */
  async function hashPin(pin) {
    const clean = String(pin || '').trim();
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(clean);
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    // Lightweight fallback if crypto.subtle is unavailable
    let h = 2166136261;
    for (let i = 0; i < clean.length; i++) {
      h ^= clean.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fnv-${h >>> 0}`;
  }

  function isLocalServerMode() {
    return window.location.protocol.startsWith('http');
  }

  async function verifyAdminLogin(password) {
    if (isLocalServerMode()) {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.token) sessionStorage.setItem(STORAGE_KEYS.sessionToken, data.token);
          sessionStorage.setItem(STORAGE_KEYS.sessionUnlocked, 'true');
          return true;
        }
        if (res.status === 401 || res.status === 429) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || 'Incorrect Admin PIN or password.');
        }
      } catch (err) {
        if (err instanceof Error && /incorrect|attempts/i.test(err.message)) {
          throw err;
        }
      }
    }

    const storedHash = localStorage.getItem(STORAGE_KEYS.pinHash);
    const inputHash = await hashPin(password);
    const expectedHash = storedHash || (await hashPin(DEFAULT_PIN));
    if (inputHash !== expectedHash) {
      throw new Error('Incorrect Admin PIN or password.');
    }
    sessionStorage.setItem(STORAGE_KEYS.sessionUnlocked, 'true');
    return true;
  }

  async function changePin(currentPin, newPin) {
    if (String(newPin).trim().length < 4) {
      throw new Error('New PIN / password must be at least 4 characters.');
    }
    const storedHash = localStorage.getItem(STORAGE_KEYS.pinHash);
    const currentHash = await hashPin(currentPin);
    const expectedHash = storedHash || (await hashPin(DEFAULT_PIN));
    if (currentHash !== expectedHash) {
      throw new Error('Current PIN / password is incorrect.');
    }

    if (isLocalServerMode()) {
      const token = sessionStorage.getItem(STORAGE_KEYS.sessionToken);
      fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ currentPassword: currentPin, newPassword: newPin }),
      }).catch(() => {});
    }

    localStorage.setItem(STORAGE_KEYS.pinHash, await hashPin(newPin));
  }

  function readCachedPortfolio() {
    try {
      const cached = localStorage.getItem(STORAGE_KEYS.localCache);
      return cached ? normalizePortfolio(JSON.parse(cached)) : null;
    } catch {
      return null;
    }
  }

  async function loadInitialPortfolio() {
    try {
      const remoteData = await SupabaseAPI.fetchPortfolio();
      if (remoteData) {
        state.portfolio = remoteData;
        localStorage.setItem(STORAGE_KEYS.localCache, JSON.stringify(remoteData));
        state.storage = {
          provider: 'supabase',
          label: `Supabase Cloud (${SUPABASE_CONFIG.table})`,
          persistent: true,
          description: `Connected to ${SUPABASE_CONFIG.url} • Table '${SUPABASE_CONFIG.table}' (id=1) & bucket '${SUPABASE_CONFIG.bucket}'.`,
        };
      } else {
        // Table exists, row id=1 empty: seed with defaults or local cache
        state.portfolio = readCachedPortfolio() || createDefaultPortfolio();
        state.storage = {
          provider: 'supabase',
          label: `Supabase Ready (${SUPABASE_CONFIG.table})`,
          persistent: true,
          description: `Connected to Supabase! Row id=1 is empty — click Save in Admin Mode to publish initial data.`,
        };
      }
    } catch (err) {
      state.portfolio = readCachedPortfolio() || createDefaultPortfolio();
      state.storage = {
        provider: 'local-fallback',
        label: 'Supabase Table Setup Pending',
        persistent: false,
        description: `Run supabase/schema.sql in Supabase SQL Editor (${err.message}). Local browser cache active meanwhile.`,
      };
    }
  }

  async function persistPortfolio(nextPortfolio) {
    state.saving = true;
    renderFloatingBar();
    const normalized = normalizePortfolio(nextPortfolio);
    normalized.updatedAt = new Date().toISOString();

    // Always cache locally too
    localStorage.setItem(STORAGE_KEYS.localCache, JSON.stringify(normalized));
    state.portfolio = normalized;
    renderAll();

    try {
      const saved = await SupabaseAPI.savePortfolio(normalized);
      state.portfolio = saved;
      state.storage = {
        provider: 'supabase',
        label: `Supabase Cloud (${SUPABASE_CONFIG.table})`,
        persistent: true,
        description: `Saved to Supabase '${SUPABASE_CONFIG.table}' (id=1) & live for all visitors.`,
      };
      localStorage.setItem(STORAGE_KEYS.localCache, JSON.stringify(saved));
      showToast('Saved permanently to Supabase!');
    } catch (err) {
      state.storage = {
        provider: 'local-fallback',
        label: 'Supabase Save Error',
        persistent: false,
        description: err.message,
      };
      showToast(
        `Saved locally, but Supabase returned: ${err.message} (Run supabase/schema.sql first)`,
        true
      );
      throw err;
    } finally {
      state.saving = false;
      renderFloatingBar();
      if (state.drawerOpen && state.activeTab === 'backup') {
        renderDrawerBody();
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. PRINTABLE / DOWNLOADABLE RESUME GENERATOR
     ------------------------------------------------------------------------ */
  function downloadResume() {
    const url = safeUrl(state.portfolio.profile.resumeUrl);
    if (url) {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }

    const { profile, skills, timeline, projects, achievements, contact } = state.portfolio;
    const exp = timeline.filter((t) => t.type === 'experience');
    const edu = timeline.filter((t) => t.type === 'education');

    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(
      profile.name
    )} - Resume</title><style>
      body{font-family:system-ui,sans-serif;color:#0f172a;padding:32px;max-width:820px;margin:auto;line-height:1.5}
      header{border-bottom:2px solid #4f46e5;padding-bottom:14px;margin-bottom:18px}
      h1{margin:0;font-size:26px} .role{color:#4f46e5;font-weight:700;margin-top:4px}
      .meta{font-size:13px;color:#475569;margin-top:6px}
      h2{font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:#4f46e5;border-bottom:1px solid #e2e8f0;padding-bottom:4px;margin:20px 0 10px}
      .row{display:flex;justify-content:space-between;font-weight:700;font-size:14px}
      .tag{display:inline-block;background:#eef2ff;color:#3730a3;padding:2px 8px;border-radius:99px;font-size:12px;margin:2px}
      .bar{background:#eef2ff;padding:10px 14px;border-radius:8px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;font-size:13px}
      button{background:#4f46e5;color:#fff;border:0;padding:7px 14px;border-radius:6px;cursor:pointer;font-weight:600}
      @media print{.bar{display:none}}
    </style></head><body>
      <div class="bar"><span>Live Resume generated from portfolio data</span><button onclick="window.print()">Print / Save PDF</button></div>
      <header><h1>${escapeHtml(profile.name)}</h1><div class="role">${escapeHtml(
        profile.role
      )}</div><div class="meta">${escapeHtml(contact.email)}${
        contact.phone ? ` • ${escapeHtml(contact.phone)}` : ''
      }${contact.location ? ` • ${escapeHtml(contact.location)}` : ''}</div></header>
      <p>${escapeHtml(profile.shortBio)} ${escapeHtml(profile.aboutBio)}</p>
      ${skills.length ? `<h2>Skills</h2><div>${skills.map((s) => `<span class="tag">${escapeHtml(s.name)}</span>`).join('')}</div>` : ''}
      ${exp.length ? `<h2>Experience</h2>${exp.map((e) => `<div style="margin-bottom:10px"><div class="row"><span>${escapeHtml(e.title)} — ${escapeHtml(e.organization)}</span><span>${escapeHtml(e.startDate)} – ${e.current ? 'Present' : escapeHtml(e.endDate)}</span></div><p style="font-size:13px;margin:4px 0">${escapeHtml(e.description)}</p></div>`).join('')}` : ''}
      ${projects.length ? `<h2>Featured Projects</h2>${projects.slice(0, 4).map((p) => `<div style="margin-bottom:10px"><div class="row"><span>${escapeHtml(p.title)}</span><span>${escapeHtml(p.year)}</span></div><p style="font-size:13px;margin:3px 0">${escapeHtml(p.shortDescription)}</p></div>`).join('')}` : ''}
      ${edu.length ? `<h2>Education</h2>${edu.map((e) => `<div><div class="row"><span>${escapeHtml(e.title)} — ${escapeHtml(e.organization)}</span><span>${escapeHtml(e.startDate)} – ${escapeHtml(e.endDate)}</span></div></div>`).join('')}` : ''}
      ${achievements.length ? `<h2>Achievements</h2><ul>${achievements.map((a) => `<li><strong>${escapeHtml(a.title)}</strong> — ${escapeHtml(a.issuer)} (${escapeHtml(a.date)})</li>`).join('')}</ul>` : ''}
    </body></html>`;

    const win = window.open('', '_blank');
    if (win) {
      win.document.write(html);
      win.document.close();
    }
  }

  function exportPortfolioJson() {
    const filename = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    const blob = new Blob([JSON.stringify(state.portfolio, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* ------------------------------------------------------------------------
     7. VISITOR VIEW RENDERERS
     ------------------------------------------------------------------------ */
  function renderAll() {
    const p = state.portfolio;
    document.title = p.settings.siteTitle || `${p.profile.name} — Portfolio`;

    // Navbar & Footer basics
    $('navInitials').textContent = p.profile.initials || 'ME';
    $('navName').textContent = p.profile.name;
    $('footerName').textContent = p.profile.name;
    $('footerNote').textContent = `${p.settings.footerNote} © ${new Date().getFullYear()}`;

    // Admin Navbar Buttons visibility
    $('navUnlockBtn').classList.toggle('hidden', state.isAdmin);
    $('navAdminGroup').classList.toggle('hidden', !state.isAdmin);
    $('footerAdminBtn').textContent = state.isAdmin ? 'Lock Edit Mode' : 'Admin Mode';

    renderHero();
    renderServices();
    renderSkills();
    renderProjects();
    renderExperience();
    renderAchievements();
    renderLeadership();
    renderEducation();
    renderTestimonials();
    renderContact();
    renderFloatingBar();
  }

  function renderHero() {
    const { profile, contact } = state.portfolio;
    const badges = [];
    if (profile.availability) {
      badges.push(
        `<span class="pill pill-live"><span class="dot-pulse"></span>${escapeHtml(
          profile.availability
        )}</span>`
      );
    }
    if (profile.location) {
      badges.push(`<span class="pill">📍 ${escapeHtml(profile.location)}</span>`);
    }
    if (state.isAdmin) {
      badges.push(
        `<button type="button" class="pill" style="cursor:pointer;border-color:var(--primary);color:var(--primary)" data-open-admin="profile">✎ Edit Profile &amp; Photo</button>`
      );
    }
    $('heroBadges').innerHTML = badges.join('');

    $('heroName').textContent = profile.name;
    $('heroRole').textContent = profile.role;
    $('heroShortBio').textContent = profile.shortBio;
    $('heroAboutBio').textContent = profile.aboutBio || '';

    const photoUrl = safeUrl(profile.photoUrl);
    $('heroPhotoBox').innerHTML = photoUrl
      ? `<img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(profile.name)}" />${
          state.isAdmin
            ? `<button type="button" class="btn btn-dark btn-xs photo-edit-overlay" data-open-admin="profile">Change Photo</button>`
            : ''
        }`
      : `<div class="avatar-fallback">
           <div class="avatar-initials">${escapeHtml(profile.initials || 'ME')}</div>
           <div class="avatar-role-pill">${escapeHtml(profile.role.split('&')[0].trim())}</div>
         </div>
         ${
           state.isAdmin
             ? `<button type="button" class="btn btn-dark btn-xs photo-edit-overlay" data-open-admin="profile">Upload Photo</button>`
             : ''
         }`;

    $('heroHighlights').innerHTML = (profile.highlights || [])
      .slice(0, 3)
      .map(
        (h) => `
      <div class="highlight-box">
        <div class="highlight-val">${escapeHtml(h.value)}</div>
        <div class="highlight-lbl">${escapeHtml(h.label)}</div>
      </div>`
      )
      .join('');

    const socialEntries = [
      ['GitHub', contact.socials.github],
      ['LinkedIn', contact.socials.linkedin],
      ['Twitter', contact.socials.twitter],
      ['Website', contact.socials.website],
      ['Instagram', contact.socials.instagram],
      ['YouTube', contact.socials.youtube],
    ].filter(([, url]) => safeUrl(url));

    $('heroSocials').innerHTML = socialEntries.length
      ? `<span class="social-label">Connect:</span>` +
        socialEntries
          .map(
            ([label, url]) =>
              `<a href="${escapeHtml(safeUrl(url))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs">${escapeHtml(
                label
              )}</a>`
          )
          .join('')
      : '';
  }

  function renderServices() {
    const list = state.portfolio.services;
    $('servicesAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="services:new">+ Add Service</button>`
      : '';

    $('servicesGrid').innerHTML = list.length
      ? list
          .map(
            (srv) => `
      <article class="card">
        ${
          state.isAdmin
            ? `<div class="card-admin-actions">
                <button type="button" class="mini-btn" data-open-admin="services:${escapeHtml(srv.id)}">Edit</button>
                <button type="button" class="mini-btn danger" data-delete-item="services:${escapeHtml(srv.id)}">✕</button>
              </div>`
            : ''
        }
        <div class="service-icon">${getSvgIcon(srv.icon)}</div>
        <h3 class="card-title">${escapeHtml(srv.title)}</h3>
        <p class="service-desc">${escapeHtml(srv.description)}</p>
        ${
          srv.deliverables && srv.deliverables.length
            ? `<ul class="deliverables">${srv.deliverables
                .map((d) => `<li>${escapeHtml(d)}</li>`)
                .join('')}</ul>`
            : ''
        }
      </article>`
          )
          .join('')
      : `<div class="empty-state">No services added yet.</div>`;
  }

  function renderSkills() {
    const skills = state.portfolio.skills;
    $('skillsAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="skills:new">+ Add Skill</button>`
      : '';

    const categories = ['All', ...new Set(skills.map((s) => s.category).filter(Boolean))];
    if (!categories.includes(state.skillFilter)) state.skillFilter = 'All';

    $('skillFilters').innerHTML =
      categories.length > 1
        ? categories
            .map(
              (cat) =>
                `<button type="button" class="filter-pill ${
                  state.skillFilter === cat ? 'active' : ''
                }" data-skill-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
            )
            .join('')
        : '';

    const filtered =
      state.skillFilter === 'All'
        ? skills
        : skills.filter((s) => s.category === state.skillFilter);

    $('skillsGrid').innerHTML = filtered.length
      ? filtered
          .map(
            (sk) => `
      <div class="card">
        <div class="skill-top">
          <div>
            <div class="skill-name">${escapeHtml(sk.name)}</div>
            <div class="skill-cat">${escapeHtml(sk.category)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:0.35rem">
            <span class="skill-pct">${Number(sk.level)}%</span>
            ${
              state.isAdmin
                ? `<button type="button" class="mini-btn" data-open-admin="skills:${escapeHtml(sk.id)}">✎</button>
                   <button type="button" class="mini-btn danger" data-delete-item="skills:${escapeHtml(sk.id)}">✕</button>`
                : ''
            }
          </div>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${Math.min(100, Math.max(5, Number(sk.level) || 80))}%"></div>
        </div>
      </div>`
          )
          .join('')
      : `<div class="empty-state">No skills in this category.</div>`;
  }

  function renderProjects() {
    const projects = state.portfolio.projects;
    $('projectsAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="projects:new">+ Add Website / Project</button>`
      : '';

    const categories = [
      'All',
      'Featured',
      ...new Set(projects.map((p) => p.category).filter(Boolean)),
    ];
    if (!categories.includes(state.projectFilter)) state.projectFilter = 'All';

    $('projectFilters').innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="filter-pill ${
            state.projectFilter === cat ? 'active' : ''
          }" data-project-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join('');

    const q = state.projectSearch.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      const catOk =
        state.projectFilter === 'All' ||
        (state.projectFilter === 'Featured' && p.featured) ||
        p.category === state.projectFilter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.problem.toLowerCase().includes(q) ||
        p.solution.toLowerCase().includes(q) ||
        (p.techStack || []).some((t) => t.toLowerCase().includes(q))
      );
    });

    $('projectsGrid').innerHTML = filtered.length
      ? filtered
          .map((proj) => {
            const thumb = safeUrl(proj.thumbnailUrl);
            const live = safeUrl(proj.liveUrl);
            const git = safeUrl(proj.githubUrl);

            return `
        <article class="card project-card">
          ${
            state.isAdmin
              ? `<div class="card-admin-actions">
                  <button type="button" class="mini-btn" data-open-admin="projects:${escapeHtml(proj.id)}">✎ Edit</button>
                  <button type="button" class="mini-btn danger" data-delete-item="projects:${escapeHtml(proj.id)}">✕</button>
                </div>`
              : ''
          }
          <div class="project-thumb">
            ${
              thumb
                ? `<img src="${escapeHtml(thumb)}" alt="${escapeHtml(proj.title)}" />`
                : `<div class="project-mockup">
                    <div class="mockup-dots">
                      <span style="background:#fb7185"></span>
                      <span style="background:#fbbf24"></span>
                      <span style="background:#34d399"></span>
                    </div>
                    <div>
                      <div style="font-size:0.75rem;color:#a5b4fc">${escapeHtml(proj.year)}</div>
                      <h4 style="font-size:1.4rem;margin-top:0.2rem">${escapeHtml(proj.title)}</h4>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;gap:0.35rem">
                      ${(proj.techStack || [])
                        .slice(0, 4)
                        .map(
                          (t) =>
                            `<span style="background:rgba(255,255,255,0.12);padding:0.15rem 0.45rem;border-radius:0.35rem;font-size:0.7rem;font-family:var(--font-mono)">${escapeHtml(
                              t
                            )}</span>`
                        )
                        .join('')}
                    </div>
                  </div>`
            }
            <div class="project-thumb-badges">
              <span class="badge-dark">${escapeHtml(proj.category)}</span>
              ${proj.featured ? `<span class="badge-featured">★ Featured</span>` : ''}
            </div>
          </div>

          <div class="project-body">
            <div class="project-head">
              <h3 class="card-title">${escapeHtml(proj.title)}</h3>
              <span class="project-year">${escapeHtml(proj.year)}</span>
            </div>
            <p class="project-desc">${escapeHtml(proj.shortDescription)}</p>

            ${
              proj.problem || proj.solution
                ? `<div class="ps-grid">
                    ${
                      proj.problem
                        ? `<div class="ps-box ps-problem"><div class="ps-label">Problem</div><p>${escapeHtml(
                            proj.problem
                          )}</p></div>`
                        : ''
                    }
                    ${
                      proj.solution
                        ? `<div class="ps-box ps-solution"><div class="ps-label">Solution</div><p>${escapeHtml(
                            proj.solution
                          )}</p></div>`
                        : ''
                    }
                  </div>`
                : ''
            }

            <div class="tech-tags">
              ${(proj.techStack || [])
                .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
                .join('')}
            </div>

            <div class="project-footer">
              ${
                live
                  ? `<a href="${escapeHtml(live)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">Live Website ↗</a>`
                  : ''
              }
              ${
                git
                  ? `<a href="${escapeHtml(git)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs">GitHub Repo</a>`
                  : ''
              }
              <button type="button" class="case-link" data-case-study="${escapeHtml(proj.id)}">
                Full Case Study
              </button>
            </div>
          </div>
        </article>`;
          })
          .join('')
      : `<div class="empty-state">No matching projects found.</div>`;
  }

  function renderExperience() {
    const items = (state.portfolio.timeline || []).filter((item) => item.type !== 'education');
    $('experienceAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="timeline:new">+ Add Experience</button>`
      : '';

    $('experienceList').innerHTML = items.length
      ? items
          .map(
            (item) => `
        <div class="timeline-item">
          <div class="timeline-dot">💼</div>
          <div class="card">
            ${
              state.isAdmin
                ? `<div class="card-admin-actions">
                    <button type="button" class="mini-btn" data-open-admin="timeline:${escapeHtml(item.id)}">Edit</button>
                    <button type="button" class="mini-btn danger" data-delete-item="timeline:${escapeHtml(item.id)}">✕</button>
                  </div>`
                : ''
            }
            <span class="pill">Experience${item.current ? ' • Current' : ''}</span>
            <h3 class="card-title" style="margin-top:0.55rem">${escapeHtml(item.title)}</h3>
            <div class="timeline-meta">
              <span class="timeline-org">${escapeHtml(item.organization)}</span>
              <span>📅 ${escapeHtml(item.startDate)} – ${
              item.current ? 'Present' : escapeHtml(item.endDate)
            }</span>
              ${item.location ? `<span>📍 ${escapeHtml(item.location)}</span>` : ''}
            </div>
            ${
              item.description
                ? `<p class="service-desc">${escapeHtml(item.description)}</p>`
                : ''
            }
            ${
              item.highlights && item.highlights.length
                ? `<ul class="timeline-bullets">${item.highlights
                    .map((h) => `<li>${escapeHtml(cleanBullet(h))}</li>`)
                    .join('')}</ul>`
                : ''
            }
          </div>
        </div>`
          )
          .join('')
      : `<div class="empty-state">No work experience entries yet.</div>`;
  }

  function renderAchievements() {
    const list = state.portfolio.achievements || [];
    $('achievementsAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="achievements:new">+ Add Coding / Award</button>`
      : '';

    $('achievementsGrid').innerHTML = list.length
      ? list
          .map((ach, idx) => {
            const url = safeUrl(ach.credentialUrl);
            const hasMetric =
              Boolean(ach.metricValue) ||
              (ach.proficiency !== null && ach.proficiency !== undefined && ach.proficiency !== '');
            const useCyan = idx % 2 === 1;

            if (hasMetric) {
              const pct = Math.min(100, Math.max(0, Number(ach.proficiency) || 0));
              return `
        <article class="card coding-card">
          ${
            state.isAdmin
              ? `<div class="card-admin-actions">
                  <button type="button" class="mini-btn" data-open-admin="achievements:${escapeHtml(ach.id)}">Edit</button>
                  <button type="button" class="mini-btn danger" data-delete-item="achievements:${escapeHtml(ach.id)}">✕</button>
                </div>`
              : ''
          }
          <div class="coding-top">
            <div class="coding-title-wrap">
              <div class="coding-icon-box">${getSvgIcon(useCyan ? 'database' : 'code')}</div>
              <div>
                <div class="coding-name">${escapeHtml(ach.title)}</div>
                <div class="coding-sub">${escapeHtml(ach.issuer)}</div>
              </div>
            </div>
            ${
              url
                ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="coding-profile-link ${
                    useCyan ? 'cyan' : ''
                  }">View Profile ↗</a>`
                : ''
            }
          </div>

          ${
            ach.metricValue
              ? `<div class="coding-metric-row">
                  <span class="coding-metric-val">${escapeHtml(ach.metricValue)}</span>
                  <span class="coding-metric-lbl">${escapeHtml(ach.metricLabel || '')}</span>
                </div>`
              : ''
          }

          ${
            ach.proficiency !== null && ach.proficiency !== undefined && ach.proficiency !== ''
              ? `<div class="coding-prof-block">
                  <div class="coding-prof-row">
                    <span>PROFICIENCY</span>
                    <span>${pct}%</span>
                  </div>
                  <div class="coding-bar-track">
                    <div class="coding-bar-fill ${useCyan ? 'cyan' : ''}" style="width:${pct}%"></div>
                  </div>
                </div>`
              : ''
          }
        </article>`;
            }

            return `
        <article class="card">
          ${
            state.isAdmin
              ? `<div class="card-admin-actions">
                  <button type="button" class="mini-btn" data-open-admin="achievements:${escapeHtml(ach.id)}">Edit</button>
                  <button type="button" class="mini-btn danger" data-delete-item="achievements:${escapeHtml(ach.id)}">✕</button>
                </div>`
              : ''
          }
          <div style="display:flex;align-items:center;gap:0.5rem">
            <span class="pill" style="color:var(--accent-mint)">🏆 ${escapeHtml(ach.badge || 'Achievement')}</span>
            ${ach.date ? `<span class="project-year">${escapeHtml(ach.date)}</span>` : ''}
          </div>
          <h3 class="card-title" style="margin-top:0.85rem">${escapeHtml(ach.title)}</h3>
          <div style="font-size:0.8rem;font-weight:700;color:var(--accent-cyan);margin-top:0.2rem">${escapeHtml(
            ach.issuer
          )}</div>
          ${ach.description ? `<p class="service-desc">${escapeHtml(ach.description)}</p>` : ''}
          ${
            url
              ? `<a href="${escapeHtml(
                  url
                )}" target="_blank" rel="noopener noreferrer" class="coding-profile-link" style="display:inline-block;margin-top:0.85rem">Verify Credential ↗</a>`
              : ''
          }
        </article>`;
          })
          .join('')
      : `<div class="empty-state">No coding achievements or certifications yet.</div>`;
  }

  function renderLeadership() {
    const list = state.portfolio.leadership || [];
    $('leadershipAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="leadership:new">+ Add Leadership</button>`
      : '';

    $('leadershipGrid').innerHTML = list.length
      ? list
          .map(
            (item) => `
        <article class="card">
          ${
            state.isAdmin
              ? `<div class="card-admin-actions">
                  <button type="button" class="mini-btn" data-open-admin="leadership:${escapeHtml(item.id)}">Edit</button>
                  <button type="button" class="mini-btn danger" data-delete-item="leadership:${escapeHtml(item.id)}">✕</button>
                </div>`
              : ''
          }
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;flex-wrap:wrap">
            <div>
              <h3 class="card-title">${escapeHtml(item.title)}</h3>
              ${
                item.organization
                  ? `<div style="font-size:0.8rem;font-weight:600;color:var(--accent-cyan);margin-top:0.2rem">${escapeHtml(
                      item.organization
                    )}</div>`
                  : ''
              }
            </div>
            ${item.period ? `<span class="project-year">${escapeHtml(item.period)}</span>` : ''}
          </div>
          ${item.description ? `<p class="service-desc">${escapeHtml(item.description)}</p>` : ''}
          ${
            item.highlights && item.highlights.length
              ? `<ul class="leadership-bullets">${item.highlights
                  .map((h) => `<li>${escapeHtml(cleanBullet(h))}</li>`)
                  .join('')}</ul>`
              : ''
          }
        </article>`
          )
          .join('')
      : `<div class="empty-state">No leadership roles added yet.</div>`;
  }

  function renderEducation() {
    const items = (state.portfolio.timeline || []).filter((item) => item.type === 'education');
    $('educationAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="timeline:new-edu">+ Add Education</button>`
      : '';

    $('educationList').innerHTML = items.length
      ? items
          .map((item, idx) => {
            const statusText =
              item.statusOrScore || (item.current ? 'In Progress' : 'Completed');
            const statusLabel =
              item.statusLabel || (item.current ? 'Status' : 'Result');
            const isScore = /\d|%/.test(statusText) && !item.current;
            const dates =
              item.startDate || item.endDate
                ? `${item.startDate}${item.startDate && (item.endDate || item.current) ? ' – ' : ''}${
                    item.endDate || (item.current ? 'Present' : '')
                  }`
                : '';

            return `
        <article class="card edu-card">
          ${
            state.isAdmin
              ? `<div class="card-admin-actions">
                  <button type="button" class="mini-btn" data-open-admin="timeline:${escapeHtml(item.id)}">Edit</button>
                  <button type="button" class="mini-btn danger" data-delete-item="timeline:${escapeHtml(item.id)}">✕</button>
                </div>`
              : ''
          }
          <div class="edu-left">
            <div class="edu-icon-box">${idx === 0 ? '🎓' : '📘'}</div>
            <div>
              <h3 class="edu-title">${escapeHtml(item.title)}</h3>
              <div class="edu-org">${escapeHtml(item.organization)}</div>
              ${
                item.board || item.location
                  ? `<div class="edu-board">${escapeHtml(item.board || item.location)}</div>`
                  : ''
              }
              ${item.description ? `<p class="service-desc">${escapeHtml(item.description)}</p>` : ''}
              ${
                item.highlights && item.highlights.length
                  ? `<ul class="timeline-bullets">${item.highlights
                      .map((h) => `<li>${escapeHtml(cleanBullet(h))}</li>`)
                      .join('')}</ul>`
                  : ''
              }
            </div>
          </div>

          <div class="edu-right">
            <div class="edu-status-val ${isScore ? 'score' : ''}">${escapeHtml(statusText)}</div>
            <div class="edu-status-lbl">${escapeHtml(statusLabel)}</div>
            ${dates ? `<div class="edu-dates">${escapeHtml(dates)}</div>` : ''}
          </div>
        </article>`;
          })
          .join('')
      : `<div class="empty-state">No academic background entries yet.</div>`;
  }

  function renderTestimonials() {
    const list = state.portfolio.testimonials;
    $('testimonialsAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="testimonials:new">+ Add Testimonial</button>`
      : '';

    $('testimonialsGrid').innerHTML = list.length
      ? list
          .map((t) => {
            const avatar = safeUrl(t.avatarUrl);
            const initials = t.name
              .split(/\s+/)
              .slice(0, 2)
              .map((s) => (s[0] || '').toUpperCase())
              .join('');
            const stars = '★'.repeat(Math.min(5, Math.max(1, Number(t.rating) || 5)));

            return `
        <article class="card">
          ${
            state.isAdmin
              ? `<div class="card-admin-actions">
                  <button type="button" class="mini-btn" data-open-admin="testimonials:${escapeHtml(t.id)}">Edit</button>
                  <button type="button" class="mini-btn danger" data-delete-item="testimonials:${escapeHtml(t.id)}">✕</button>
                </div>`
              : ''
          }
          <div class="stars">${stars}</div>
          <p class="quote-text">&ldquo;${escapeHtml(t.quote)}&rdquo;</p>
          <div class="author-row">
            ${
              avatar
                ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(t.name)}" class="author-avatar" />`
                : `<div class="author-avatar">${escapeHtml(initials || 'CL')}</div>`
            }
            <div>
              <strong style="font-size:0.88rem">${escapeHtml(t.name)}</strong>
              <div style="font-size:0.75rem;color:var(--text-soft)">${escapeHtml(t.role)}${
              t.company ? ` @ ${escapeHtml(t.company)}` : ''
            }</div>
            </div>
          </div>
        </article>`;
          })
          .join('')
      : `<div class="empty-state">No testimonials yet.</div>`;
  }

  function renderContact() {
    const c = state.portfolio.contact;
    $('contactAdminBtn').innerHTML = state.isAdmin
      ? `<button type="button" class="btn btn-primary btn-sm" data-open-admin="contact">✎ Edit Contact Details</button>`
      : '';

    const socialLinks = [
      ['GitHub', c.socials.github],
      ['LinkedIn', c.socials.linkedin],
      ['Twitter / X', c.socials.twitter],
      ['Website', c.socials.website],
      ['Instagram', c.socials.instagram],
      ['YouTube', c.socials.youtube],
    ].filter(([, url]) => safeUrl(url));

    $('contactInfoCard').innerHTML = `
      <h3 class="card-title">Contact Information</h3>
      <div class="contact-list">
        ${
          c.email
            ? `<div class="contact-row">
                <span>✉️</span>
                <div>
                  <div class="contact-label">Email</div>
                  <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap">
                    <a href="mailto:${escapeHtml(c.email)}" style="font-weight:600;font-size:0.9rem">${escapeHtml(
                      c.email
                    )}</a>
                    <button type="button" id="copyEmailBtn" class="mini-btn">Copy</button>
                  </div>
                </div>
              </div>`
            : ''
        }
        ${
          c.phone
            ? `<div class="contact-row"><span>📞</span><div><div class="contact-label">Phone</div><a href="tel:${escapeHtml(
                c.phone
              )}" style="font-weight:600;font-size:0.9rem">${escapeHtml(c.phone)}</a></div></div>`
            : ''
        }
        ${
          c.location
            ? `<div class="contact-row"><span>📍</span><div><div class="contact-label">Location</div><div style="font-weight:600;font-size:0.9rem">${escapeHtml(
                c.location
              )}</div></div></div>`
            : ''
        }
        ${
          c.responseTime
            ? `<div class="contact-row"><span>⏱️</span><div><div class="contact-label">Response Time</div><div style="font-size:0.86rem;color:var(--text-muted)">${escapeHtml(
                c.responseTime
              )}</div></div></div>`
            : ''
        }
      </div>
      ${
        socialLinks.length
          ? `<div style="margin-top:1.4rem;padding-top:1.1rem;border-top:1px solid var(--border)">
              <div class="contact-label" style="margin-bottom:0.6rem">Social Profiles</div>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
                ${socialLinks
                  .map(
                    ([label, url]) =>
                      `<a href="${escapeHtml(safeUrl(url))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs">${escapeHtml(
                        label
                      )}</a>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
    `;

    const copyBtn = $('copyEmailBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(c.email);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => (copyBtn.textContent = 'Copy'), 1800);
        } catch {
          showToast('Could not copy email.', true);
        }
      });
    }
  }

  function renderFloatingBar() {
    const bar = $('adminFloatingBar');
    bar.classList.toggle('hidden', !state.isAdmin);
    if (state.isAdmin) {
      $('storageBadge').textContent = state.saving ? 'Saving to Supabase...' : state.storage.label;
    }
  }

  /* ------------------------------------------------------------------------
     8. PROTECTED ADMIN DRAWER RENDERERS & FORM HANDLERS
     ------------------------------------------------------------------------ */
  const DRAWER_TABS = [
    { id: 'profile', label: 'Profile & Photo' },
    { id: 'services', label: 'Services' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'timeline', label: 'Exp & Education' },
    { id: 'achievements', label: 'Coding & Awards' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
    { id: 'messages', label: 'Inbox' },
    { id: 'backup', label: 'Backup & PIN' },
  ];

  function openAdminDrawer(tab = 'profile', itemId = null) {
    state.activeTab = tab;
    state.editingItemId = itemId;
    state.drawerOpen = true;
    $('adminDrawer').classList.remove('hidden');
    renderDrawer();
  }

  function closeAdminDrawer() {
    state.drawerOpen = false;
    $('adminDrawer').classList.add('hidden');
  }

  function renderDrawer() {
    $('drawerTabs').innerHTML = DRAWER_TABS.map(
      (t) =>
        `<button type="button" class="drawer-tab ${
          state.activeTab === t.id ? 'active' : ''
        }" data-drawer-tab="${t.id}">${t.label}</button>`
    ).join('');
    renderDrawerBody();
  }

  function assetFieldHtml(idPrefix, label, value, accept, helper = '') {
    const preview =
      value && accept.includes('image')
        ? `<img src="${escapeHtml(safeUrl(value))}" alt="Preview" class="asset-preview" />`
        : '';
    return `
      <div class="field">
        <label for="${idPrefix}Url">${label}</label>
        <div class="asset-row">
          <input id="${idPrefix}Url" type="text" value="${escapeHtml(value)}" placeholder="https://..." />
          <input id="${idPrefix}File" type="file" accept="${accept}" class="hidden" />
          <button type="button" id="${idPrefix}UploadBtn" class="btn btn-outline btn-sm">Upload to Supabase</button>
          ${value ? `<button type="button" id="${idPrefix}ClearBtn" class="btn btn-outline btn-sm">Clear</button>` : ''}
        </div>
        ${helper ? `<small style="font-size:0.72rem;color:var(--text-soft)">${helper}</small>` : ''}
        <div id="${idPrefix}Status" style="font-size:0.74rem;color:var(--primary)"></div>
        ${preview}
      </div>`;
  }

  function bindAssetField(idPrefix, onUrlChange) {
    const urlInput = $(`${idPrefix}Url`);
    const fileInput = $(`${idPrefix}File`);
    const uploadBtn = $(`${idPrefix}UploadBtn`);
    const clearBtn = $(`${idPrefix}ClearBtn`);
    const statusEl = $(`${idPrefix}Status`);

    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        uploadBtn.disabled = true;
        statusEl.textContent = `Uploading to Supabase '${SUPABASE_CONFIG.bucket}'...`;
        try {
          const publicUrl = await SupabaseAPI.uploadImage(file);
          urlInput.value = publicUrl;
          statusEl.textContent = 'Uploaded to Supabase Storage!';
          onUrlChange(publicUrl);
        } catch (err) {
          statusEl.textContent = '';
          showToast(err.message, true);
        } finally {
          uploadBtn.disabled = false;
          fileInput.value = '';
        }
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        urlInput.value = '';
        onUrlChange('');
      });
    }
  }

  function renderDrawerBody() {
    const body = $('drawerBody');
    const p = state.portfolio;

    if (state.activeTab === 'profile') {
      const prof = p.profile;
      body.innerHTML = `
        <form id="profileForm" class="stack-md">
          <div class="form-row-3">
            <div class="field" style="grid-column:span 2"><label>Full Name *</label><input id="profName" required value="${escapeHtml(prof.name)}" /></div>
            <div class="field"><label>Initials</label><input id="profInitials" maxlength="4" value="${escapeHtml(prof.initials)}" /></div>
          </div>
          <div class="field"><label>Role / Headline *</label><input id="profRole" required value="${escapeHtml(prof.role)}" /></div>
          <div class="form-row-2">
            <div class="field"><label>Availability Badge</label><input id="profAvail" value="${escapeHtml(prof.availability)}" /></div>
            <div class="field"><label>Location</label><input id="profLoc" value="${escapeHtml(prof.location)}" /></div>
          </div>
          <div class="field"><label>Short Bio *</label><textarea id="profShort" rows="3" required>${escapeHtml(prof.shortBio)}</textarea></div>
          <div class="field"><label>Detailed About Bio</label><textarea id="profAbout" rows="3">${escapeHtml(prof.aboutBio)}</textarea></div>
          ${assetFieldHtml('profPhoto', 'Profile Photo (Upload to Supabase portfolio-images or URL)', prof.photoUrl, 'image/*', 'Leave empty to show gradient initials avatar.')}
          ${assetFieldHtml('profResume', 'Resume / CV Link or Upload', prof.resumeUrl, 'application/pdf,image/*', 'Leave empty to auto-generate a printable PDF resume from your portfolio.')}
          <div class="field">
            <label>Highlight Stats (Format: Value | Label, one per line)</label>
            <textarea id="profHighlights" rows="3">${escapeHtml(
              (prof.highlights || []).map((h) => `${h.value} | ${h.label}`).join('\n')
            )}</textarea>
          </div>
          <div><button type="submit" class="btn btn-primary">Save Profile Permanently</button></div>
        </form>`;

      let photoVal = prof.photoUrl;
      let resumeVal = prof.resumeUrl;
      bindAssetField('profPhoto', (u) => {
        photoVal = u;
      });
      bindAssetField('profResume', (u) => {
        resumeVal = u;
      });

      $('profileForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const highlights = $('profHighlights')
          .value.split('\n')
          .map((line, i) => {
            const [val, lbl] = line.split('|').map((s) => s.trim());
            return val && lbl ? { id: `hl-${i + 1}`, value: val, label: lbl } : null;
          })
          .filter(Boolean);

        await persistPortfolio({
          ...p,
          profile: {
            ...prof,
            name: $('profName').value.trim(),
            initials: $('profInitials').value.trim().toUpperCase() || 'ME',
            role: $('profRole').value.trim(),
            availability: $('profAvail').value.trim(),
            location: $('profLoc').value.trim(),
            shortBio: $('profShort').value.trim(),
            aboutBio: $('profAbout').value.trim(),
            photoUrl: $('profPhotoUrl').value.trim() || photoVal,
            resumeUrl: $('profResumeUrl').value.trim() || resumeVal,
            highlights,
          },
        }).catch(() => {});
      });
      return;
    }

    if (state.activeTab === 'projects') {
      if (state.editingItemId) {
        const existing =
          state.editingItemId === 'new'
            ? null
            : p.projects.find((item) => item.id === state.editingItemId);
        const proj = existing || {
          id: createId('proj'),
          title: '',
          category: 'Web App',
          year: new Date().getFullYear().toString(),
          featured: false,
          shortDescription: '',
          problem: '',
          solution: '',
          techStack: [],
          liveUrl: '',
          githubUrl: '',
          thumbnailUrl: '',
        };

        body.innerHTML = `
          <form id="projectEditForm" class="stack-md">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong>${existing ? 'Edit Project' : 'Add Website / Project'}</strong>
              <button type="button" id="cancelItemBtn" class="btn btn-outline btn-xs">Cancel</button>
            </div>
            <div class="form-row-3">
              <div class="field" style="grid-column:span 2"><label>Project Name *</label><input id="prjTitle" required value="${escapeHtml(proj.title)}" /></div>
              <div class="field"><label>Year</label><input id="prjYear" value="${escapeHtml(proj.year)}" /></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Category</label><input id="prjCat" value="${escapeHtml(proj.category)}" /></div>
              <label style="display:flex;align-items:center;gap:0.5rem;margin-top:1.4rem;font-size:0.85rem;font-weight:600">
                <input id="prjFeat" type="checkbox" ${proj.featured ? 'checked' : ''} /> Featured Project
              </label>
            </div>
            <div class="field"><label>Short Description *</label><textarea id="prjDesc" rows="2" required>${escapeHtml(proj.shortDescription)}</textarea></div>
            <div class="form-row-2">
              <div class="field"><label>Problem Solved</label><textarea id="prjProb" rows="3">${escapeHtml(proj.problem)}</textarea></div>
              <div class="field"><label>Engineered Solution</label><textarea id="prjSol" rows="3">${escapeHtml(proj.solution)}</textarea></div>
            </div>
            <div class="field"><label>Tech Stack (comma separated)</label><input id="prjTech" value="${escapeHtml((proj.techStack || []).join(', '))}" /></div>
            <div class="form-row-2">
              <div class="field"><label>Live Website URL</label><input id="prjLive" value="${escapeHtml(proj.liveUrl)}" /></div>
              <div class="field"><label>GitHub Repo URL</label><input id="prjGit" value="${escapeHtml(proj.githubUrl)}" /></div>
            </div>
            ${assetFieldHtml('prjThumb', 'Thumbnail (Upload to Supabase portfolio-images or URL)', proj.thumbnailUrl, 'image/*', 'Leave blank for auto browser-frame preview.')}
            <div><button type="submit" class="btn btn-primary">Save Project Permanently</button></div>
          </form>`;

        let thumbVal = proj.thumbnailUrl;
        bindAssetField('prjThumb', (u) => {
          thumbVal = u;
        });
        $('cancelItemBtn').addEventListener('click', () => {
          state.editingItemId = null;
          renderDrawerBody();
        });
        $('projectEditForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const updated = {
            ...proj,
            title: $('prjTitle').value.trim(),
            year: $('prjYear').value.trim(),
            category: $('prjCat').value.trim() || 'Web App',
            featured: $('prjFeat').checked,
            shortDescription: $('prjDesc').value.trim(),
            problem: $('prjProb').value.trim(),
            solution: $('prjSol').value.trim(),
            techStack: $('prjTech')
              .value.split(',')
              .map((s) => s.trim())
              .filter(Boolean),
            liveUrl: $('prjLive').value.trim(),
            githubUrl: $('prjGit').value.trim(),
            thumbnailUrl: $('prjThumbUrl').value.trim() || thumbVal,
          };
          const nextProjects = existing
            ? p.projects.map((item) => (item.id === updated.id ? updated : item))
            : [updated, ...p.projects];

          await persistPortfolio({ ...p, projects: nextProjects })
            .then(() => {
              state.editingItemId = null;
              renderDrawerBody();
            })
            .catch(() => {});
        });
        return;
      }

      body.innerHTML = renderCollectionListHtml(
        'projects',
        `Websites & Projects (${p.projects.length})`,
        '+ Add Project',
        p.projects.map((item) => ({
          id: item.id,
          title: item.title,
          sub: `${item.category} • ${item.year}${item.featured ? ' • ★ Featured' : ''}`,
        }))
      );
      return;
    }

    if (state.activeTab === 'skills') {
      const existing =
        state.editingItemId && state.editingItemId !== 'new'
          ? p.skills.find((s) => s.id === state.editingItemId)
          : null;
      const showForm = Boolean(state.editingItemId);
      const sk = existing || { id: createId('sk'), name: '', category: 'Frontend', level: 85 };

      body.innerHTML = `
        <div class="stack-md">
          ${
            showForm
              ? `<form id="skillForm" class="card stack-md">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <strong>${existing ? 'Edit Skill' : 'Add New Skill'}</strong>
                    <button type="button" id="cancelItemBtn" class="btn btn-outline btn-xs">Cancel</button>
                  </div>
                  <div class="form-row-3">
                    <div class="field"><label>Skill Name *</label><input id="skName" required value="${escapeHtml(sk.name)}" /></div>
                    <div class="field"><label>Category *</label><input id="skCat" required value="${escapeHtml(sk.category)}" /></div>
                    <div class="field"><label>Level (10-100%)</label><input id="skLvl" type="number" min="10" max="100" value="${Number(sk.level)}" /></div>
                  </div>
                  <div><button type="submit" class="btn btn-primary btn-sm">Save Skill Permanently</button></div>
                </form>`
              : `<div style="display:flex;justify-content:space-between;align-items:center">
                  <span class="modal-sub">Total Skills: ${p.skills.length}</span>
                  <button type="button" class="btn btn-primary btn-sm" data-drawer-new="new">+ Add Skill</button>
                </div>`
          }
          <div class="stack-md">
            ${p.skills
              .map(
                (s) => `
              <div class="admin-item-row">
                <div><strong>${escapeHtml(s.name)}</strong><div class="modal-sub">${escapeHtml(s.category)} • ${Number(s.level)}%</div></div>
                <div style="display:flex;gap:0.35rem">
                  <button type="button" class="mini-btn" data-drawer-edit="${escapeHtml(s.id)}">Edit</button>
                  <button type="button" class="mini-btn danger" data-delete-item="skills:${escapeHtml(s.id)}">Delete</button>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>`;

      if (showForm) {
        $('cancelItemBtn').addEventListener('click', () => {
          state.editingItemId = null;
          renderDrawerBody();
        });
        $('skillForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const updated = {
            ...sk,
            name: $('skName').value.trim(),
            category: $('skCat').value.trim() || 'Other',
            level: Math.min(100, Math.max(10, Number($('skLvl').value) || 85)),
          };
          const nextSkills = existing
            ? p.skills.map((s) => (s.id === updated.id ? updated : s))
            : [...p.skills, updated];
          await persistPortfolio({ ...p, skills: nextSkills })
            .then(() => {
              state.editingItemId = null;
              renderDrawerBody();
            })
            .catch(() => {});
        });
      }
      return;
    }

    if (state.activeTab === 'services') {
      if (state.editingItemId) {
        const existing =
          state.editingItemId === 'new' ? null : p.services.find((s) => s.id === state.editingItemId);
        const srv = existing || {
          id: createId('srv'),
          title: '',
          icon: 'code',
          description: '',
          deliverables: [],
        };
        body.innerHTML = `
          <form id="srvForm" class="stack-md">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong>${existing ? 'Edit Service' : 'Add Service'}</strong>
              <button type="button" id="cancelItemBtn" class="btn btn-outline btn-xs">Cancel</button>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Title *</label><input id="srvTitle" required value="${escapeHtml(srv.title)}" /></div>
              <div class="field"><label>Icon</label>
                <select id="srvIcon">
                  ${['code', 'layout', 'server', 'zap', 'globe', 'smartphone', 'database', 'sparkles']
                    .map(
                      (ic) => `<option value="${ic}" ${srv.icon === ic ? 'selected' : ''}>${ic}</option>`
                    )
                    .join('')}
                </select>
              </div>
            </div>
            <div class="field"><label>Description *</label><textarea id="srvDesc" rows="3" required>${escapeHtml(srv.description)}</textarea></div>
            <div class="field"><label>Deliverables (comma separated)</label><input id="srvDeliv" value="${escapeHtml((srv.deliverables || []).join(', '))}" /></div>
            <div><button type="submit" class="btn btn-primary">Save Service Permanently</button></div>
          </form>`;
        $('cancelItemBtn').addEventListener('click', () => {
          state.editingItemId = null;
          renderDrawerBody();
        });
        $('srvForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const updated = {
            ...srv,
            title: $('srvTitle').value.trim(),
            icon: $('srvIcon').value,
            description: $('srvDesc').value.trim(),
            deliverables: $('srvDeliv')
              .value.split(',')
              .map((s) => s.trim())
              .filter(Boolean),
          };
          const next = existing
            ? p.services.map((s) => (s.id === updated.id ? updated : s))
            : [...p.services, updated];
          await persistPortfolio({ ...p, services: next })
            .then(() => {
              state.editingItemId = null;
              renderDrawerBody();
            })
            .catch(() => {});
        });
        return;
      }

      body.innerHTML = renderCollectionListHtml(
        'services',
        `Services (${p.services.length})`,
        '+ Add Service',
        p.services.map((s) => ({ id: s.id, title: s.title, sub: s.description.slice(0, 80) }))
      );
      return;
    }

    if (state.activeTab === 'timeline') {
      if (state.editingItemId) {
        const isNewEdu = state.editingItemId === 'new-edu';
        const isNew = state.editingItemId === 'new' || isNewEdu;
        const existing = isNew
          ? null
          : p.timeline.find((t) => t.id === state.editingItemId);
        const tl = existing || {
          id: createId('tl'),
          type: isNewEdu ? 'education' : 'experience',
          title: '',
          organization: '',
          board: '',
          location: '',
          startDate: '',
          endDate: '',
          current: false,
          statusOrScore: '',
          statusLabel: '',
          description: '',
          highlights: [],
        };
        body.innerHTML = `
          <form id="tlForm" class="stack-md">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong>${existing ? 'Edit Experience / Education' : 'Add Experience / Education'}</strong>
              <button type="button" id="cancelItemBtn" class="btn btn-outline btn-xs">Cancel</button>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Type</label>
                <select id="tlType">
                  <option value="experience" ${tl.type === 'experience' ? 'selected' : ''}>Work Experience</option>
                  <option value="education" ${tl.type === 'education' ? 'selected' : ''}>Education</option>
                </select>
              </div>
              <div class="field"><label>Role / Degree Title *</label><input id="tlTitle" required value="${escapeHtml(tl.title)}" placeholder="e.g. B.Tech — Computer Science Engineering" /></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Company / College *</label><input id="tlOrg" required value="${escapeHtml(tl.organization)}" /></div>
              <div class="field"><label>University / Board / Location</label><input id="tlBoard" value="${escapeHtml(tl.board || tl.location || '')}" placeholder="e.g. AKTU University, Lucknow" /></div>
            </div>
            <div class="form-row-3">
              <div class="field"><label>Start Year / Date</label><input id="tlStart" value="${escapeHtml(tl.startDate)}" placeholder="2023" /></div>
              <div class="field"><label>End Year / Date</label><input id="tlEnd" value="${escapeHtml(tl.endDate)}" placeholder="2027 (Expected)" /></div>
              <label style="display:flex;align-items:center;gap:0.45rem;margin-top:1.4rem;font-size:0.8rem;font-weight:600">
                <input id="tlCurr" type="checkbox" ${tl.current ? 'checked' : ''} /> Currently here
              </label>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Status / Score Highlight (for Education card)</label><input id="tlScore" value="${escapeHtml(tl.statusOrScore || '')}" placeholder="In Progress, 91%, 8.8 CGPA" /></div>
              <div class="field"><label>Highlight Label</label><input id="tlScoreLbl" value="${escapeHtml(tl.statusLabel || '')}" placeholder="Status, Score, CGPA" /></div>
            </div>
            <div class="field"><label>Description</label><textarea id="tlDesc" rows="2">${escapeHtml(tl.description)}</textarea></div>
            <div class="field"><label>Key Highlights (one per line)</label><textarea id="tlHigh" rows="3">${escapeHtml((tl.highlights || []).join('\n'))}</textarea></div>
            <div><button type="submit" class="btn btn-primary">Save Entry Permanently</button></div>
          </form>`;

        $('cancelItemBtn').addEventListener('click', () => {
          state.editingItemId = null;
          renderDrawerBody();
        });
        $('tlForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const boardVal = $('tlBoard').value.trim();
          const updated = {
            ...tl,
            type: $('tlType').value === 'education' ? 'education' : 'experience',
            title: $('tlTitle').value.trim(),
            organization: $('tlOrg').value.trim(),
            board: boardVal,
            location: boardVal,
            startDate: $('tlStart').value.trim(),
            endDate: $('tlEnd').value.trim(),
            current: $('tlCurr').checked,
            statusOrScore: $('tlScore').value.trim(),
            statusLabel: $('tlScoreLbl').value.trim(),
            description: $('tlDesc').value.trim(),
            highlights: $('tlHigh')
              .value.split('\n')
              .map((s) => s.trim())
              .filter(Boolean),
          };
          const next = existing
            ? p.timeline.map((t) => (t.id === updated.id ? updated : t))
            : [updated, ...p.timeline];
          await persistPortfolio({ ...p, timeline: next })
            .then(() => {
              state.editingItemId = null;
              renderDrawerBody();
            })
            .catch(() => {});
        });
        return;
      }

      body.innerHTML = renderCollectionListHtml(
        'timeline',
        `Experience & Education (${p.timeline.length})`,
        '+ Add Entry',
        p.timeline.map((t) => ({
          id: t.id,
          title: t.title,
          sub: `${t.type.toUpperCase()} • ${t.organization}`,
        }))
      );
      return;
    }

    if (state.activeTab === 'achievements') {
      if (state.editingItemId) {
        const existing =
          state.editingItemId === 'new'
            ? null
            : p.achievements.find((a) => a.id === state.editingItemId);
        const ach = existing || {
          id: createId('ach'),
          title: '',
          issuer: '',
          date: new Date().getFullYear().toString(),
          badge: 'DSA Platform',
          metricValue: '',
          metricLabel: '',
          proficiency: '',
          credentialUrl: '',
          description: '',
        };
        body.innerHTML = `
          <form id="achForm" class="stack-md">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong>${existing ? 'Edit Coding / Achievement' : 'Add Coding Platform or Certification'}</strong>
              <button type="button" id="cancelItemBtn" class="btn btn-outline btn-xs">Cancel</button>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Platform / Award Title *</label><input id="achTitle" required value="${escapeHtml(ach.title)}" placeholder="e.g. LeetCode, HackerRank, AWS Cert" /></div>
              <div class="field"><label>Subtitle / Issuer *</label><input id="achIssuer" required value="${escapeHtml(ach.issuer)}" placeholder="e.g. Arrays, Trees, DP, Graphs" /></div>
            </div>
            <div class="form-row-3">
              <div class="field"><label>Hero Stat (for Coding card)</label><input id="achMetricVal" value="${escapeHtml(ach.metricValue || '')}" placeholder="e.g. 350+ or 5★" /></div>
              <div class="field"><label>Stat Label</label><input id="achMetricLbl" value="${escapeHtml(ach.metricLabel || '')}" placeholder="e.g. Problems Solved" /></div>
              <div class="field"><label>Proficiency % (0-100)</label><input id="achProf" type="number" min="0" max="100" value="${ach.proficiency ?? ''}" placeholder="72" /></div>
            </div>
            <div class="form-row-3">
              <div class="field"><label>Badge</label><input id="achBadge" value="${escapeHtml(ach.badge)}" /></div>
              <div class="field"><label>Year / Status</label><input id="achDate" value="${escapeHtml(ach.date)}" /></div>
              <div class="field"><label>Profile / Credential URL</label><input id="achUrl" value="${escapeHtml(ach.credentialUrl)}" placeholder="https://..." /></div>
            </div>
            <div class="field"><label>Description (for Certifications/Awards)</label><textarea id="achDesc" rows="2">${escapeHtml(ach.description)}</textarea></div>
            <div><button type="submit" class="btn btn-primary">Save Achievement Permanently</button></div>
          </form>`;
        $('cancelItemBtn').addEventListener('click', () => {
          state.editingItemId = null;
          renderDrawerBody();
        });
        $('achForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const rawProf = $('achProf').value.trim();
          const updated = {
            ...ach,
            title: $('achTitle').value.trim(),
            issuer: $('achIssuer').value.trim(),
            metricValue: $('achMetricVal').value.trim(),
            metricLabel: $('achMetricLbl').value.trim(),
            proficiency: rawProf === '' ? null : Math.min(100, Math.max(0, Number(rawProf) || 0)),
            badge: $('achBadge').value.trim() || 'Achievement',
            date: $('achDate').value.trim(),
            credentialUrl: $('achUrl').value.trim(),
            description: $('achDesc').value.trim(),
          };
          const next = existing
            ? p.achievements.map((a) => (a.id === updated.id ? updated : a))
            : [updated, ...p.achievements];
          await persistPortfolio({ ...p, achievements: next })
            .then(() => {
              state.editingItemId = null;
              renderDrawerBody();
            })
            .catch(() => {});
        });
        return;
      }

      body.innerHTML = renderCollectionListHtml(
        'achievements',
        `Coding Platforms & Certifications (${p.achievements.length})`,
        '+ Add Coding / Award',
        p.achievements.map((a) => ({
          id: a.id,
          title: a.title,
          sub: a.metricValue ? `${a.metricValue} ${a.metricLabel || ''} • ${a.issuer}` : `${a.issuer} • ${a.date}`,
        }))
      );
      return;
    }

    if (state.activeTab === 'leadership') {
      if (state.editingItemId) {
        const existing =
          state.editingItemId === 'new'
            ? null
            : (p.leadership || []).find((l) => l.id === state.editingItemId);
        const lead = existing || {
          id: createId('lead'),
          title: '',
          organization: '',
          period: '',
          description: '',
          highlights: [],
        };
        body.innerHTML = `
          <form id="leadForm" class="stack-md">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong>${existing ? 'Edit Leadership Role' : 'Add Leadership Role'}</strong>
              <button type="button" id="cancelItemBtn" class="btn btn-outline btn-xs">Cancel</button>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Role / Title *</label><input id="leadTitle" required value="${escapeHtml(lead.title)}" /></div>
              <div class="field"><label>Club / Event / Organization</label><input id="leadOrg" value="${escapeHtml(lead.organization)}" /></div>
            </div>
            <div class="field"><label>Period</label><input id="leadPeriod" value="${escapeHtml(lead.period)}" placeholder="2024 – Present" /></div>
            <div class="field"><label>Bullet Highlights (one per line)</label><textarea id="leadBullets" rows="4">${escapeHtml((lead.highlights || []).join('\n'))}</textarea></div>
            <div><button type="submit" class="btn btn-primary">Save Leadership Permanently</button></div>
          </form>`;
        $('cancelItemBtn').addEventListener('click', () => {
          state.editingItemId = null;
          renderDrawerBody();
        });
        $('leadForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const updated = {
            ...lead,
            title: $('leadTitle').value.trim(),
            organization: $('leadOrg').value.trim(),
            period: $('leadPeriod').value.trim(),
            description: '',
            highlights: $('leadBullets')
              .value.split('\n')
              .map((s) => s.trim())
              .filter(Boolean),
          };
          const list = p.leadership || [];
          const next = existing
            ? list.map((l) => (l.id === updated.id ? updated : l))
            : [updated, ...list];
          await persistPortfolio({ ...p, leadership: next })
            .then(() => {
              state.editingItemId = null;
              renderDrawerBody();
            })
            .catch(() => {});
        });
        return;
      }

      const list = p.leadership || [];
      body.innerHTML = renderCollectionListHtml(
        'leadership',
        `Leadership & Community (${list.length})`,
        '+ Add Leadership',
        list.map((l) => ({ id: l.id, title: l.title, sub: `${l.organization} ${l.period ? `• ${l.period}` : ''}` }))
      );
      return;
    }

    if (state.activeTab === 'testimonials') {
      if (state.editingItemId) {
        const existing =
          state.editingItemId === 'new'
            ? null
            : p.testimonials.find((t) => t.id === state.editingItemId);
        const test = existing || {
          id: createId('test'),
          name: '',
          role: '',
          company: '',
          rating: 5,
          avatarUrl: '',
          quote: '',
        };
        body.innerHTML = `
          <form id="testForm" class="stack-md">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong>${existing ? 'Edit Testimonial' : 'Add Testimonial'}</strong>
              <button type="button" id="cancelItemBtn" class="btn btn-outline btn-xs">Cancel</button>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Author Name *</label><input id="tName" required value="${escapeHtml(test.name)}" /></div>
              <div class="field"><label>Role / Title</label><input id="tRole" value="${escapeHtml(test.role)}" /></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Company</label><input id="tComp" value="${escapeHtml(test.company)}" /></div>
              <div class="field"><label>Rating</label>
                <select id="tRate">
                  ${[5, 4, 3, 2, 1]
                    .map((n) => `<option value="${n}" ${Number(test.rating) === n ? 'selected' : ''}>${n} Stars</option>`)
                    .join('')}
                </select>
              </div>
            </div>
            <div class="field"><label>Quote *</label><textarea id="tQuote" rows="3" required>${escapeHtml(test.quote)}</textarea></div>
            ${assetFieldHtml('tAvatar', 'Avatar Photo (Optional Upload to portfolio-images or URL)', test.avatarUrl, 'image/*')}
            <div><button type="submit" class="btn btn-primary">Save Testimonial</button></div>
          </form>`;
        let avVal = test.avatarUrl;
        bindAssetField('tAvatar', (u) => {
          avVal = u;
        });
        $('cancelItemBtn').addEventListener('click', () => {
          state.editingItemId = null;
          renderDrawerBody();
        });
        $('testForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const updated = {
            ...test,
            name: $('tName').value.trim(),
            role: $('tRole').value.trim(),
            company: $('tComp').value.trim(),
            rating: Number($('tRate').value) || 5,
            quote: $('tQuote').value.trim(),
            avatarUrl: $('tAvatarUrl').value.trim() || avVal,
          };
          const next = existing
            ? p.testimonials.map((t) => (t.id === updated.id ? updated : t))
            : [updated, ...p.testimonials];
          await persistPortfolio({ ...p, testimonials: next })
            .then(() => {
              state.editingItemId = null;
              renderDrawerBody();
            })
            .catch(() => {});
        });
        return;
      }

      body.innerHTML = renderCollectionListHtml(
        'testimonials',
        `Testimonials (${p.testimonials.length})`,
        '+ Add Testimonial',
        p.testimonials.map((t) => ({
          id: t.id,
          title: t.name,
          sub: `${t.role}${t.company ? ` @ ${t.company}` : ''}`,
        }))
      );
      return;
    }

    if (state.activeTab === 'contact') {
      const c = p.contact;
      body.innerHTML = `
        <form id="contactAdminForm" class="stack-md">
          <div class="form-row-2">
            <div class="field"><label>Email *</label><input id="cEmail" type="email" required value="${escapeHtml(c.email)}" /></div>
            <div class="field"><label>Phone</label><input id="cPhone" value="${escapeHtml(c.phone)}" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label>Location</label><input id="cLoc" value="${escapeHtml(c.location)}" /></div>
            <div class="field"><label>Response Time</label><input id="cResp" value="${escapeHtml(c.responseTime)}" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label>GitHub URL</label><input id="sGit" value="${escapeHtml(c.socials.github)}" /></div>
            <div class="field"><label>LinkedIn URL</label><input id="sLin" value="${escapeHtml(c.socials.linkedin)}" /></div>
            <div class="field"><label>Twitter / X URL</label><input id="sTw" value="${escapeHtml(c.socials.twitter)}" /></div>
            <div class="field"><label>Website URL</label><input id="sWeb" value="${escapeHtml(c.socials.website)}" /></div>
            <div class="field"><label>Instagram URL</label><input id="sIg" value="${escapeHtml(c.socials.instagram)}" /></div>
            <div class="field"><label>YouTube URL</label><input id="sYt" value="${escapeHtml(c.socials.youtube)}" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label>Site Title</label><input id="setTitle" value="${escapeHtml(p.settings.siteTitle)}" /></div>
            <div class="field"><label>Footer Note</label><input id="setFoot" value="${escapeHtml(p.settings.footerNote)}" /></div>
          </div>
          <div><button type="submit" class="btn btn-primary">Save Contact Details Permanently</button></div>
        </form>`;

      $('contactAdminForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        await persistPortfolio({
          ...p,
          contact: {
            email: $('cEmail').value.trim(),
            phone: $('cPhone').value.trim(),
            location: $('cLoc').value.trim(),
            responseTime: $('cResp').value.trim(),
            socials: {
              github: $('sGit').value.trim(),
              linkedin: $('sLin').value.trim(),
              twitter: $('sTw').value.trim(),
              website: $('sWeb').value.trim(),
              instagram: $('sIg').value.trim(),
              youtube: $('sYt').value.trim(),
            },
          },
          settings: {
            siteTitle: $('setTitle').value.trim(),
            footerNote: $('setFoot').value.trim(),
          },
        }).catch(() => {});
      });
      return;
    }

    if (state.activeTab === 'messages') {
      body.innerHTML = `<div id="messagesList" class="stack-md"><p class="modal-sub">Loading inbox from Supabase...</p></div>`;
      loadMessagesIntoDrawer();
      return;
    }

    if (state.activeTab === 'backup') {
      body.innerHTML = `
        <div class="stack-md">
          <div class="alert ${state.storage.persistent ? 'alert-success' : 'alert-warn'}">
            <strong>${escapeHtml(state.storage.label)}</strong><br />
            <span>${escapeHtml(state.storage.description)}</span><br />
            <small>Last updated: ${escapeHtml(new Date(p.updatedAt).toLocaleString())}</small>
          </div>

          <div class="card stack-md">
            <strong>Backup &amp; Restore (JSON)</strong>
            <p class="modal-sub">Export your full portfolio JSON anytime or restore from a backup file.</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem">
              <button type="button" id="drawerExportBtn" class="btn btn-primary btn-sm">Export Data (JSON)</button>
              <input type="file" id="drawerImportInput" accept=".json,application/json" class="hidden" />
              <button type="button" id="drawerImportBtn" class="btn btn-outline btn-sm">Import Data (JSON)</button>
            </div>
          </div>

          <form id="pinForm" class="card stack-md">
            <strong>Change Admin PIN / Password</strong>
            <div class="form-row-3">
              <div class="field"><label>Current PIN</label><input id="pinCurrent" type="password" required /></div>
              <div class="field"><label>New PIN</label><input id="pinNew" type="password" required /></div>
              <div class="field"><label>Confirm New</label><input id="pinConfirm" type="password" required /></div>
            </div>
            <div id="pinFeedback" class="alert hidden"></div>
            <div><button type="submit" class="btn btn-dark btn-sm">Update Admin PIN</button></div>
          </form>

          <div class="card stack-md" style="border-color:rgba(244,63,94,0.35)">
            <strong style="color:var(--rose)">Reset to Starter Template</strong>
            <p class="modal-sub">Restores all sections back to the default template and saves to Supabase.</p>
            <div><button type="button" id="drawerResetBtn" class="btn btn-danger btn-sm">Reset Portfolio Data</button></div>
          </div>
        </div>`;

      $('drawerExportBtn').addEventListener('click', exportPortfolioJson);
      $('drawerImportBtn').addEventListener('click', () => $('drawerImportInput').click());
      $('drawerImportInput').addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const parsed = JSON.parse(await file.text());
          await persistPortfolio(normalizePortfolio(parsed));
          showToast('JSON backup imported & saved to Supabase!');
        } catch (err) {
          showToast(err.message || 'Invalid JSON file.', true);
        } finally {
          e.target.value = '';
        }
      });

      $('pinForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fb = $('pinFeedback');
        const cur = $('pinCurrent').value;
        const next = $('pinNew').value;
        const conf = $('pinConfirm').value;
        if (next !== conf) {
          fb.className = 'alert alert-error';
          fb.textContent = 'New PIN and confirmation do not match.';
          return;
        }
        try {
          await changePin(cur, next);
          fb.className = 'alert alert-success';
          fb.textContent = 'Admin PIN updated successfully!';
          $('pinForm').reset();
        } catch (err) {
          fb.className = 'alert alert-error';
          fb.textContent = err.message;
        }
      });

      $('drawerResetBtn').addEventListener('click', async () => {
        if (!window.confirm('Reset all portfolio data back to starter template?')) return;
        await persistPortfolio(createDefaultPortfolio()).catch(() => {});
      });
    }
  }

  function renderCollectionListHtml(tabKey, heading, addLabel, rows) {
    return `
      <div class="stack-md">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="modal-sub">${escapeHtml(heading)}</span>
          <button type="button" class="btn btn-primary btn-sm" data-drawer-new="new">${escapeHtml(addLabel)}</button>
        </div>
        ${
          rows.length
            ? rows
                .map(
                  (r) => `
          <div class="admin-item-row">
            <div style="min-width:0">
              <strong style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(r.title)}</strong>
              <div class="modal-sub">${escapeHtml(r.sub)}</div>
            </div>
            <div style="display:flex;gap:0.35rem;flex-shrink:0">
              <button type="button" class="mini-btn" data-drawer-edit="${escapeHtml(r.id)}">Edit</button>
              <button type="button" class="mini-btn danger" data-delete-item="${escapeHtml(tabKey)}:${escapeHtml(r.id)}">Delete</button>
            </div>
          </div>`
                )
                .join('')
            : `<div class="empty-state">No items yet.</div>`
        }
      </div>`;
  }

  async function loadMessagesIntoDrawer() {
    const wrap = $('messagesList');
    if (!wrap) return;
    let msgs = [];
    try {
      msgs = await SupabaseAPI.fetchMessages();
    } catch {
      msgs = JSON.parse(localStorage.getItem(STORAGE_KEYS.localMessages) || '[]');
    }
    state.messages = msgs;

    if (!msgs.length) {
      wrap.innerHTML = `<div class="empty-state">No visitor messages yet.</div>`;
      return;
    }

    wrap.innerHTML = msgs
      .map(
        (m) => `
      <div class="card">
        <div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">
          <div>
            <strong>${escapeHtml(m.name)}</strong> ${m.read ? '' : '<span class="pill pill-live">NEW</span>'}
            <div class="modal-sub">${escapeHtml(m.email)} • ${escapeHtml(
          new Date(m.createdAt).toLocaleString()
        )}</div>
          </div>
          <div style="display:flex;gap:0.35rem">
            <a href="mailto:${escapeHtml(m.email)}" class="mini-btn">Reply</a>
            <button type="button" class="mini-btn" data-toggle-msg="${escapeHtml(m.id)}">${
          m.read ? 'Mark Unread' : 'Mark Read'
        }</button>
            <button type="button" class="mini-btn danger" data-delete-msg="${escapeHtml(
              m.id
            )}">Delete</button>
          </div>
        </div>
        <div style="margin-top:0.5rem;font-size:0.8rem;font-weight:700;color:var(--primary)">${escapeHtml(
          m.subject
        )}</div>
        <p style="margin-top:0.35rem;font-size:0.86rem;white-space:pre-wrap">${escapeHtml(
          m.message
        )}</p>
      </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     9. GLOBAL EVENTS & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function applyTheme(isDark) {
    state.darkMode = isDark;
    document.documentElement.classList.toggle('dark', isDark);
    $('themeIcon').textContent = isDark ? '☀️' : '🌙';
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }

  function openUnlockModal() {
    $('unlockError').classList.add('hidden');
    $('unlockPasswordInput').value = '';
    $('unlockModal').classList.remove('hidden');
    setTimeout(() => $('unlockPasswordInput').focus(), 40);
  }

  function closeUnlockModal() {
    $('unlockModal').classList.add('hidden');
  }

  function lockAdminMode() {
    state.isAdmin = false;
    sessionStorage.removeItem(STORAGE_KEYS.sessionUnlocked);
    sessionStorage.removeItem(STORAGE_KEYS.sessionToken);
    if (isLocalServerMode()) {
      fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    }
    closeAdminDrawer();
    renderAll();
    showToast('Edit Mode locked. Clean visitor view active.');
  }

  function openCaseStudy(projId) {
    const proj = state.portfolio.projects.find((p) => p.id === projId);
    if (!proj) return;
    $('caseMeta').textContent = `${proj.category} • ${proj.year}`;
    $('caseTitle').textContent = proj.title;

    const thumb = safeUrl(proj.thumbnailUrl);
    const live = safeUrl(proj.liveUrl);
    const git = safeUrl(proj.githubUrl);

    $('caseBody').innerHTML = `
      <div class="stack-md">
        ${thumb ? `<img src="${escapeHtml(thumb)}" alt="${escapeHtml(proj.title)}" style="border-radius:1rem;width:100%;max-height:18rem;object-fit:cover" />` : ''}
        <p>${escapeHtml(proj.shortDescription)}</p>
        ${proj.problem ? `<div class="ps-box ps-problem"><div class="ps-label">The Problem</div><p>${escapeHtml(proj.problem)}</p></div>` : ''}
        ${proj.solution ? `<div class="ps-box ps-solution"><div class="ps-label">The Solution</div><p>${escapeHtml(proj.solution)}</p></div>` : ''}
        <div class="tech-tags">${(proj.techStack || []).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}</div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;padding-top:0.5rem">
          ${live ? `<a href="${escapeHtml(live)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Visit Live Website ↗</a>` : ''}
          ${git ? `<a href="${escapeHtml(git)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View Source Code</a>` : ''}
        </div>
      </div>`;

    $('caseStudyModal').classList.remove('hidden');
  }

  function bindEvents() {
    // Theme toggle
    $('themeToggleBtn').addEventListener('click', () => applyTheme(!state.darkMode));

    // Mobile drawer
    $('mobileMenuBtn').addEventListener('click', () =>
      $('mobileMenu').classList.toggle('hidden')
    );
    $('mobileMenu').addEventListener('click', (e) => {
      if (e.target.tagName === 'A') $('mobileMenu').classList.add('hidden');
    });

    // Resume buttons
    $('navResumeBtn').addEventListener('click', downloadResume);
    $('mobileResumeBtn').addEventListener('click', () => {
      $('mobileMenu').classList.add('hidden');
      downloadResume();
    });
    $('heroResumeBtn').addEventListener('click', downloadResume);

    // Admin Unlock / Lock triggers
    $('navUnlockBtn').addEventListener('click', openUnlockModal);
    $('footerAdminBtn').addEventListener('click', () =>
      state.isAdmin ? lockAdminMode() : openUnlockModal()
    );
    $('navAdminPanelBtn').addEventListener('click', () => openAdminDrawer('profile'));
    $('barOpenPanelBtn').addEventListener('click', () => openAdminDrawer('profile'));
    $('barExportBtn').addEventListener('click', exportPortfolioJson);
    $('navLockBtn').addEventListener('click', lockAdminMode);
    $('barLockBtn').addEventListener('click', lockAdminMode);

    $('closeUnlockBtn').addEventListener('click', closeUnlockModal);
    $('cancelUnlockBtn').addEventListener('click', closeUnlockModal);
    $('closeDrawerBtn').addEventListener('click', closeAdminDrawer);
    $('closeCaseStudyBtn').addEventListener('click', () =>
      $('caseStudyModal').classList.add('hidden')
    );

    // Keyboard shortcut Ctrl+Shift+E
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        if (state.isAdmin) {
          state.drawerOpen ? closeAdminDrawer() : openAdminDrawer('profile');
        } else {
          openUnlockModal();
        }
      }
    });

    // Unlock Form submit
    $('unlockForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = $('unlockError');
      errEl.classList.add('hidden');
      const btn = $('submitUnlockBtn');
      btn.disabled = true;
      try {
        await verifyAdminLogin($('unlockPasswordInput').value);
        state.isAdmin = true;
        closeUnlockModal();
        renderAll();
        showToast('Edit Mode unlocked! Click Edit on any section or open Admin Panel.');
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      } finally {
        btn.disabled = false;
      }
    });

    // Project search input
    $('projectSearchInput').addEventListener('input', (e) => {
      state.projectSearch = e.target.value;
      renderProjects();
    });

    // Public Client / Peer Review Star Picker & Submission
    function updateReviewStars(rating) {
      state.reviewRating = Math.min(5, Math.max(1, Number(rating) || 5));
      const picker = $('reviewStarPicker');
      if (!picker) return;
      picker.querySelectorAll('.star-btn').forEach((btn) => {
        const val = Number(btn.dataset.rate || 0);
        btn.classList.toggle('active', val <= state.reviewRating);
      });
    }

    const starPicker = $('reviewStarPicker');
    if (starPicker) {
      starPicker.addEventListener('click', (e) => {
        const starBtn = e.target.closest('.star-btn');
        if (starBtn && starBtn.dataset.rate) {
          updateReviewStars(Number(starBtn.dataset.rate));
        }
      });
    }

    const jumpReviewBtn = $('jumpReviewBtn');
    if (jumpReviewBtn) {
      jumpReviewBtn.addEventListener('click', () => {
        setTimeout(() => $('reviewName')?.focus(), 250);
      });
    }

    const reviewForm = $('clientReviewForm');
    if (reviewForm) {
      reviewForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fb = $('reviewFeedback');
        const btn = $('reviewSubmitBtn');
        fb.className = 'alert hidden';

        const name = $('reviewName').value.trim();
        const role = $('reviewRole').value.trim() || 'Client';
        const company = $('reviewCompany').value.trim();
        const quote = $('reviewQuote').value.trim();

        if (name.length < 2) {
          fb.className = 'alert alert-error';
          fb.textContent = 'Please enter your name (at least 2 characters).';
          return;
        }
        if (quote.length < 10) {
          fb.className = 'alert alert-error';
          fb.textContent = 'Please write at least 10 characters in your review.';
          return;
        }

        const newReview = {
          id: createId('test'),
          name,
          role,
          company,
          rating: state.reviewRating || 5,
          avatarUrl: '',
          quote,
        };

        btn.disabled = true;
        btn.textContent = 'Publishing...';

        try {
          let savedPortfolio = null;
          try {
            const latest = (await SupabaseAPI.fetchPortfolio()) || state.portfolio;
            const nextPortfolio = normalizePortfolio({
              ...latest,
              testimonials: [newReview, ...(latest.testimonials || [])],
            });
            savedPortfolio = await SupabaseAPI.savePortfolio(nextPortfolio);
          } catch (sbErr) {
            if (isLocalServerMode()) {
              const apiRes = await fetch('/api/testimonials', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, role, company, rating: newReview.rating, quote }),
              });
              const apiJson = await apiRes.json().catch(() => ({}));
              if (!apiRes.ok) throw new Error(apiJson.error || sbErr.message);
              savedPortfolio = normalizePortfolio(apiJson.portfolio);
            } else {
              throw sbErr;
            }
          }

          state.portfolio = savedPortfolio;
          localStorage.setItem(STORAGE_KEYS.localCache, JSON.stringify(savedPortfolio));
          renderTestimonials();
          if (state.drawerOpen && state.activeTab === 'testimonials') {
            renderDrawerBody();
          }

          reviewForm.reset();
          updateReviewStars(5);
          fb.className = 'alert alert-success';
          fb.textContent = 'Thank you! Your review has been published live.';
          showToast('Review published live!');
        } catch (err) {
          fb.className = 'alert alert-error';
          fb.textContent = err.message || 'Could not publish review right now.';
        } finally {
          btn.disabled = false;
          btn.textContent = 'Publish Review';
        }
      });
    }

    // Contact Form submission
    $('contactForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = $('contactFormFeedback');
      const btn = $('contactSubmitBtn');
      fb.className = 'alert hidden';
      btn.disabled = true;

      const payload = {
        name: $('contactFormName').value.trim(),
        email: $('contactFormEmail').value.trim(),
        subject: $('contactFormSubject').value.trim() || 'Portfolio Inquiry',
        message: $('contactFormMessage').value.trim(),
      };

      try {
        let saved;
        try {
          saved = await SupabaseAPI.submitMessage(payload);
        } catch {
          // Local backup if portfolio_messages table isn't created yet
          saved = { ...payload, id: createId('msg'), read: false, createdAt: new Date().toISOString() };
          const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.localMessages) || '[]');
          list.unshift(saved);
          localStorage.setItem(STORAGE_KEYS.localMessages, JSON.stringify(list));
        }
        fb.className = 'alert alert-success';
        fb.textContent = 'Thank you! Your message has been sent and saved.';
        $('contactForm').reset();
      } catch (err) {
        fb.className = 'alert alert-error';
        fb.textContent = err.message || 'Could not send message.';
      } finally {
        btn.disabled = false;
      }
    });

    // Global click delegation for filters, case studies, inline admin buttons, drawer actions
    document.body.addEventListener('click', async (e) => {
      const target = e.target.closest('button');
      if (!target) return;

      if (target.dataset.skillFilter) {
        state.skillFilter = target.dataset.skillFilter;
        renderSkills();
        return;
      }
      if (target.dataset.projectFilter) {
        state.projectFilter = target.dataset.projectFilter;
        renderProjects();
        return;
      }
      if (target.dataset.timelineFilter) {
        state.timelineFilter = target.dataset.timelineFilter;
        renderTimeline();
        return;
      }
      if (target.dataset.caseStudy) {
        openCaseStudy(target.dataset.caseStudy);
        return;
      }
      if (target.dataset.openAdmin) {
        if (!state.isAdmin) return;
        const [tab, itemId] = target.dataset.openAdmin.split(':');
        openAdminDrawer(tab, itemId || null);
        return;
      }
      if (target.dataset.deleteItem) {
        if (!state.isAdmin) return;
        const [col, id] = target.dataset.deleteItem.split(':');
        if (!window.confirm('Delete this item permanently?')) return;
        const nextList = (state.portfolio[col] || []).filter((item) => item.id !== id);
        await persistPortfolio({ ...state.portfolio, [col]: nextList })
          .then(() => {
            if (state.drawerOpen) renderDrawerBody();
          })
          .catch(() => {});
        return;
      }
      if (target.dataset.drawerTab) {
        state.activeTab = target.dataset.drawerTab;
        state.editingItemId = null;
        renderDrawer();
        return;
      }
      if (target.dataset.drawerNew) {
        state.editingItemId = 'new';
        renderDrawerBody();
        return;
      }
      if (target.dataset.drawerEdit) {
        state.editingItemId = target.dataset.drawerEdit;
        renderDrawerBody();
        return;
      }
      if (target.dataset.toggleMsg) {
        const id = target.dataset.toggleMsg;
        const msg = state.messages.find((m) => m.id === id);
        if (!msg) return;
        await SupabaseAPI.markMessageRead(id, !msg.read).catch(() => {});
        loadMessagesIntoDrawer();
        return;
      }
      if (target.dataset.deleteMsg) {
        const id = target.dataset.deleteMsg;
        await SupabaseAPI.deleteMessage(id).catch(() => {});
        loadMessagesIntoDrawer();
      }
    });
  }

  function finishInitialReveal() {
    document.body.classList.remove('portfolio-loading');
    const loader = $('initialLoader');
    if (loader) loader.remove();
  }

  async function init() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    applyTheme(savedTheme ? savedTheme === 'dark' : true);

    state.isAdmin = sessionStorage.getItem(STORAGE_KEYS.sessionUnlocked) === 'true';

    bindEvents();

    // Paint cached portfolio immediately for returning visitors; otherwise wait for
    // Supabase before revealing so the starter template never flashes for 1-2s.
    const cachedPortfolio = readCachedPortfolio();
    if (cachedPortfolio) {
      state.portfolio = cachedPortfolio;
      renderAll();
      finishInitialReveal();
    }

    try {
      await loadInitialPortfolio();
      renderAll();
    } finally {
      finishInitialReveal();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
