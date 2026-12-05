import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const SECRET_FILE = path.join(DATA_DIR, '.auth-secret');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

// Basic in-memory rate limit tracking for login attempts
const loginAttempts = new Map();
const MAX_FAILED_ATTEMPTS = 10;
const LOCK_WINDOW_MS = 5 * 60 * 1000;

let cachedSecret = null;

/**
 * Resolves a persistent HMAC signing secret from env or server/data/.auth-secret.
 */
async function getSigningSecret() {
  if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.trim().length >= 16) {
    return process.env.AUTH_SECRET.trim();
  }
  if (cachedSecret) return cachedSecret;

  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const existing = (await fs.readFile(SECRET_FILE, 'utf8')).trim();
    if (existing.length >= 32) {
      cachedSecret = existing;
      return cachedSecret;
    }
  } catch {
    // Secret file doesn't exist yet; create one below
  }

  const generated = crypto.randomBytes(32).toString('hex');
  await fs.writeFile(SECRET_FILE, generated, { encoding: 'utf8', mode: 0o600 });
  cachedSecret = generated;
  return cachedSecret;
}

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return { salt, hash: derived };
}

export function verifyPasswordHash(password, salt, expectedHash) {
  const derived = crypto.scryptSync(String(password), salt, 64);
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

/**
 * Verifies user-supplied PIN/password against stored hash or fallback env/default password.
 */
export async function checkAdminPassword(password, store) {
  const authConfig = await store.getAuthConfig();
  if (authConfig && authConfig.hash && authConfig.salt) {
    return {
      valid: verifyPasswordHash(password, authConfig.salt, authConfig.hash),
      isDefaultPassword: false,
    };
  }

  const envPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const a = Buffer.from(String(password));
  const b = Buffer.from(String(envPassword));
  const valid = a.length === b.length && crypto.timingSafeEqual(a, b);
  return {
    valid,
    isDefaultPassword: !process.env.ADMIN_PASSWORD,
  };
}

export async function createSessionToken(isDefaultPassword = false) {
  const secret = await getSigningSecret();
  const payload = {
    role: 'admin',
    isDefaultPassword,
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export async function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, signature] = parts;

  const secret = await getSigningSecret();
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp || payload.role !== 'admin') {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function extractTokenFromRequest(req) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieHeader = req.headers.cookie || '';
  const match = cookieHeader
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith('portfolio_admin_token='));
  if (match) {
    return decodeURIComponent(match.split('=').slice(1).join('='));
  }
  return null;
}

export async function requireAdmin(req, res, next) {
  const token = extractTokenFromRequest(req);
  const session = await verifySessionToken(token);
  if (!session) {
    return res.status(401).json({
      error: 'Unauthorized: Please unlock Edit / Admin Mode with your PIN or password.',
    });
  }
  req.adminSession = session;
  return next();
}

export function checkLoginRateLimit(ip) {
  const key = ip || 'unknown';
  const entry = loginAttempts.get(key);
  if (!entry) return { allowed: true };
  if (Date.now() > entry.resetAt) {
    loginAttempts.delete(key);
    return { allowed: true };
  }
  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    const secondsLeft = Math.ceil((entry.resetAt - Date.now()) / 1000);
    return { allowed: false, secondsLeft };
  }
  return { allowed: true };
}

export function recordFailedLogin(ip) {
  const key = ip || 'unknown';
  const entry = loginAttempts.get(key);
  if (!entry || Date.now() > entry.resetAt) {
    loginAttempts.set(key, { count: 1, resetAt: Date.now() + LOCK_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearFailedLogins(ip) {
  loginAttempts.delete(ip || 'unknown');
}
