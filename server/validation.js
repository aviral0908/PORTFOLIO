import { createDefaultPortfolio } from './data/defaultPortfolio.js';

const MAX_STR = 5000;

function cleanStr(val, fallback = '', maxLen = MAX_STR) {
  if (typeof val !== 'string') return fallback;
  return val.trim().slice(0, maxLen);
}

function cleanUrl(val, fallback = '') {
  const s = cleanStr(val, fallback, 2000);
  if (!s) return '';
  // Allow relative upload paths, http/https URLs, mailto, tel, and valid image data URLs
  if (
    s.startsWith('/') ||
    s.startsWith('http://') ||
    s.startsWith('https://') ||
    s.startsWith('mailto:') ||
    s.startsWith('tel:') ||
    /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(s)
  ) {
    return s;
  }
  return `https://${s}`;
}

function ensureArray(val) {
  return Array.isArray(val) ? val : [];
}

function cleanStringArray(val, maxItems = 30, maxLen = 160) {
  return ensureArray(val)
    .map((item) => cleanStr(item, '', maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

/**
 * Validates and normalizes any incoming portfolio JSON (from Editor saves or JSON Backup imports)
 * so missing optional fields never crash the visitor UI.
 */
export function sanitizePortfolioPayload(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Invalid portfolio JSON format: expected an object.');
  }

  // Support both direct portfolio objects and exported wrapper { portfolio: ... }
  const raw = input.portfolio && typeof input.portfolio === 'object' ? input.portfolio : input;
  const defaults = createDefaultPortfolio();

  const rawProfile = raw.profile && typeof raw.profile === 'object' ? raw.profile : {};
  const name = cleanStr(rawProfile.name, defaults.profile.name, 120);
  const derivedInitials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'ME';

  const profile = {
    name,
    initials: cleanStr(rawProfile.initials, derivedInitials, 4) || derivedInitials,
    role: cleanStr(rawProfile.role, defaults.profile.role, 180),
    shortBio: cleanStr(rawProfile.shortBio, defaults.profile.shortBio, 600),
    aboutBio: cleanStr(rawProfile.aboutBio, defaults.profile.aboutBio, 2500),
    availability: cleanStr(rawProfile.availability, '', 140),
    location: cleanStr(rawProfile.location, '', 140),
    photoUrl: cleanUrl(rawProfile.photoUrl, ''),
    resumeUrl: cleanUrl(rawProfile.resumeUrl, ''),
    highlights: ensureArray(rawProfile.highlights)
      .slice(0, 8)
      .map((item, idx) => ({
        id: cleanStr(item?.id, `hl-${idx + 1}`, 64),
        label: cleanStr(item?.label, 'Metric', 60),
        value: cleanStr(item?.value, '0', 32),
      }))
      .filter((item) => item.label && item.value),
  };

  const services = ensureArray(raw.services)
    .slice(0, 24)
    .map((srv, idx) => ({
      id: cleanStr(srv?.id, `srv-${idx + 1}`, 64),
      title: cleanStr(srv?.title, 'Service', 120),
      icon: cleanStr(srv?.icon, 'code', 32),
      description: cleanStr(srv?.description, '', 600),
      deliverables: cleanStringArray(srv?.deliverables, 8, 80),
    }))
    .filter((srv) => srv.title);

  const skills = ensureArray(raw.skills)
    .slice(0, 100)
    .map((sk, idx) => {
      const numericLevel = Number(sk?.level);
      const level = Number.isFinite(numericLevel)
        ? Math.min(100, Math.max(10, Math.round(numericLevel)))
        : 85;
      return {
        id: cleanStr(sk?.id, `sk-${idx + 1}`, 64),
        name: cleanStr(sk?.name, '', 80),
        category: cleanStr(sk?.category, 'Other', 50) || 'Other',
        level,
      };
    })
    .filter((sk) => sk.name);

  const projects = ensureArray(raw.projects)
    .slice(0, 60)
    .map((proj, idx) => ({
      id: cleanStr(proj?.id, `proj-${idx + 1}`, 64),
      title: cleanStr(proj?.title, 'Untitled Project', 140),
      category: cleanStr(proj?.category, 'Web App', 60) || 'Web App',
      year: cleanStr(proj?.year, new Date().getFullYear().toString(), 20),
      featured: Boolean(proj?.featured),
      shortDescription: cleanStr(proj?.shortDescription, '', 600),
      problem: cleanStr(proj?.problem, '', 1200),
      solution: cleanStr(proj?.solution, '', 1200),
      techStack: cleanStringArray(proj?.techStack, 20, 48),
      liveUrl: cleanUrl(proj?.liveUrl, ''),
      githubUrl: cleanUrl(proj?.githubUrl, ''),
      thumbnailUrl: cleanUrl(proj?.thumbnailUrl, ''),
    }))
    .filter((proj) => proj.title);

  const timeline = ensureArray(raw.timeline)
    .slice(0, 40)
    .map((item, idx) => ({
      id: cleanStr(item?.id, `tl-${idx + 1}`, 64),
      type: item?.type === 'education' ? 'education' : 'experience',
      title: cleanStr(item?.title, '', 140),
      organization: cleanStr(item?.organization, '', 140),
      board: cleanStr(item?.board, '', 140),
      location: cleanStr(item?.location, '', 120),
      startDate: cleanStr(item?.startDate, '', 40),
      endDate: cleanStr(item?.endDate, '', 40),
      current: Boolean(item?.current),
      statusOrScore: cleanStr(item?.statusOrScore, '', 60),
      statusLabel: cleanStr(item?.statusLabel, '', 40),
      description: cleanStr(item?.description, '', 1000),
      highlights: cleanStringArray(item?.highlights, 10, 240),
    }))
    .filter((item) => item.title && item.organization);

  const achievements = ensureArray(raw.achievements)
    .slice(0, 50)
    .map((ach, idx) => {
      const rawProf = ach?.proficiency;
      const numericProf =
        rawProf !== undefined && rawProf !== null && rawProf !== '' ? Number(rawProf) : null;
      const proficiency =
        numericProf !== null && Number.isFinite(numericProf)
          ? Math.min(100, Math.max(0, Math.round(numericProf)))
          : null;
      return {
        id: cleanStr(ach?.id, `ach-${idx + 1}`, 64),
        title: cleanStr(ach?.title, '', 160),
        issuer: cleanStr(ach?.issuer, '', 120),
        date: cleanStr(ach?.date, '', 40),
        badge: cleanStr(ach?.badge, 'Achievement', 40),
        metricValue: cleanStr(ach?.metricValue, '', 40),
        metricLabel: cleanStr(ach?.metricLabel, '', 100),
        proficiency,
        credentialUrl: cleanUrl(ach?.credentialUrl, ''),
        description: cleanStr(ach?.description, '', 600),
      };
    })
    .filter((ach) => ach.title);

  const leadership = ensureArray(raw.leadership)
    .slice(0, 30)
    .map((item, idx) => ({
      id: cleanStr(item?.id, `lead-${idx + 1}`, 64),
      title: cleanStr(item?.title, '', 140),
      organization: cleanStr(item?.organization, '', 140),
      period: cleanStr(item?.period, '', 60),
      description: cleanStr(item?.description, '', 600),
      highlights: cleanStringArray(item?.highlights, 10, 240),
    }))
    .filter((item) => item.title);

  const testimonials = ensureArray(raw.testimonials)
    .slice(0, 40)
    .map((t, idx) => {
      const numericRating = Number(t?.rating);
      const rating = Number.isFinite(numericRating)
        ? Math.min(5, Math.max(1, Math.round(numericRating)))
        : 5;
      return {
        id: cleanStr(t?.id, `test-${idx + 1}`, 64),
        name: cleanStr(t?.name, '', 100),
        role: cleanStr(t?.role, '', 100),
        company: cleanStr(t?.company, '', 100),
        rating,
        avatarUrl: cleanUrl(t?.avatarUrl, ''),
        quote: cleanStr(t?.quote, '', 1200),
      };
    })
    .filter((t) => t.name && t.quote);

  const rawContact = raw.contact && typeof raw.contact === 'object' ? raw.contact : {};
  const rawSocials =
    rawContact.socials && typeof rawContact.socials === 'object' ? rawContact.socials : {};

  const contact = {
    email: cleanStr(rawContact.email, defaults.contact.email, 160),
    phone: cleanStr(rawContact.phone, '', 60),
    location: cleanStr(rawContact.location, defaults.contact.location, 160),
    responseTime: cleanStr(rawContact.responseTime, defaults.contact.responseTime, 120),
    socials: {
      github: cleanUrl(rawSocials.github, ''),
      linkedin: cleanUrl(rawSocials.linkedin, ''),
      twitter: cleanUrl(rawSocials.twitter, ''),
      website: cleanUrl(rawSocials.website, ''),
      instagram: cleanUrl(rawSocials.instagram, ''),
      youtube: cleanUrl(rawSocials.youtube, ''),
    },
  };

  const rawSettings = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
  const settings = {
    siteTitle: cleanStr(rawSettings.siteTitle, `${profile.name} — Portfolio`, 140),
    footerNote: cleanStr(rawSettings.footerNote, defaults.settings.footerNote, 240),
  };

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    profile,
    services,
    skills,
    projects,
    timeline,
    achievements,
    leadership,
    testimonials,
    contact,
    settings,
  };
}

export function validateContactSubmission(body) {
  const name = cleanStr(body?.name, '', 120);
  const email = cleanStr(body?.email, '', 180);
  const subject = cleanStr(body?.subject, 'Portfolio Inquiry', 180);
  const message = cleanStr(body?.message, '', 3000);

  if (!name || name.length < 2) {
    return { error: 'Please enter your name (at least 2 characters).' };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!message || message.length < 10) {
    return { error: 'Please enter a message (at least 10 characters).' };
  }

  return {
    data: { name, email, subject: subject || 'Portfolio Inquiry', message },
  };
}

export function validateReviewSubmission(body) {
  const name = cleanStr(body?.name, '', 100);
  const role = cleanStr(body?.role, 'Client', 100) || 'Client';
  const company = cleanStr(body?.company, '', 100);
  const quote = cleanStr(body?.quote, '', 1200);
  const numericRating = Number(body?.rating);
  const rating = Number.isFinite(numericRating)
    ? Math.min(5, Math.max(1, Math.round(numericRating)))
    : 5;

  if (!name || name.length < 2) {
    return { error: 'Please enter your name (at least 2 characters).' };
  }
  if (!quote || quote.length < 10) {
    return { error: 'Please enter a review (at least 10 characters).' };
  }

  return {
    data: { name, role, company, rating, avatarUrl: '', quote },
  };
}

const ALLOWED_MIME_EXTENSIONS = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'application/pdf': 'pdf',
};

export function validateUploadPayload(body) {
  const filename = cleanStr(body?.filename, 'upload', 120);
  const mimeType = cleanStr(body?.mimeType, '', 80).toLowerCase();
  const base64 = typeof body?.base64 === 'string' ? body.base64.trim() : '';

  const ext = ALLOWED_MIME_EXTENSIONS[mimeType];
  if (!ext) {
    return {
      error: 'Unsupported file type. Allowed: PNG, JPG, WEBP, GIF images or PDF resume.',
    };
  }
  if (!base64) {
    return { error: 'Missing file data.' };
  }

  // Strip optional data URI prefix if provided
  const rawBase64 = base64.includes(',') ? base64.split(',').pop() : base64;
  const buffer = Buffer.from(rawBase64, 'base64');

  const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
  if (!buffer.length || buffer.length > MAX_BYTES) {
    return { error: 'File must be between 1 byte and 8 MB.' };
  }

  return {
    originalName: filename.replace(/\.[^.]+$/, ''),
    ext,
    mimeType,
    buffer,
  };
}
