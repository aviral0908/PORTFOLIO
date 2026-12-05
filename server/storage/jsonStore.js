import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createDefaultPortfolio } from '../data/defaultPortfolio.js';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const UPLOADS_DIR = path.resolve(process.cwd(), 'server', 'uploads');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const AUTH_FILE = path.join(DATA_DIR, 'auth.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

/**
 * Writes JSON atomically via a temporary file + rename so crashes never corrupt stored data.
 */
async function writeJsonAtomic(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf8');
  await fs.rename(tempPath, filePath);
}

async function readJsonSafe(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export class JsonFileStore {
  constructor() {
    this.provider = 'json-file';
  }

  async init() {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const existing = await readJsonSafe(PORTFOLIO_FILE, null);
    if (!existing) {
      await writeJsonAtomic(PORTFOLIO_FILE, createDefaultPortfolio());
    }
  }

  getInfo() {
    return {
      provider: 'json-file',
      label: 'Server JSON Database',
      persistent: true,
      description: 'Changes are saved to server/data/portfolio.json and live for all visitors.',
    };
  }

  async getPortfolio() {
    const data = await readJsonSafe(PORTFOLIO_FILE, null);
    if (data) return data;
    const seeded = createDefaultPortfolio();
    await writeJsonAtomic(PORTFOLIO_FILE, seeded);
    return seeded;
  }

  async savePortfolio(portfolioData) {
    const updated = {
      ...portfolioData,
      updatedAt: new Date().toISOString(),
    };
    await writeJsonAtomic(PORTFOLIO_FILE, updated);
    return updated;
  }

  async resetPortfolio() {
    const seeded = createDefaultPortfolio();
    await writeJsonAtomic(PORTFOLIO_FILE, seeded);
    return seeded;
  }

  async getAuthConfig() {
    return readJsonSafe(AUTH_FILE, null);
  }

  async saveAuthConfig(config) {
    await writeJsonAtomic(AUTH_FILE, config);
    return config;
  }

  async getMessages() {
    const messages = await readJsonSafe(MESSAGES_FILE, []);
    return Array.isArray(messages) ? messages : [];
  }

  async addMessage(message) {
    const messages = await this.getMessages();
    const record = {
      id: `msg-${crypto.randomUUID()}`,
      createdAt: new Date().toISOString(),
      read: false,
      ...message,
    };
    messages.unshift(record);
    await writeJsonAtomic(MESSAGES_FILE, messages);
    return record;
  }

  async updateMessage(id, patch) {
    const messages = await this.getMessages();
    let updatedItem = null;
    const next = messages.map((msg) => {
      if (msg.id === id) {
        updatedItem = { ...msg, ...patch };
        return updatedItem;
      }
      return msg;
    });
    if (!updatedItem) return null;
    await writeJsonAtomic(MESSAGES_FILE, next);
    return updatedItem;
  }

  async deleteMessage(id) {
    const messages = await this.getMessages();
    const next = messages.filter((msg) => msg.id !== id);
    await writeJsonAtomic(MESSAGES_FILE, next);
    return true;
  }

  async saveUpload({ originalName, ext, buffer }) {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const safeBase = String(originalName || 'asset')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 32)
      .toLowerCase();
    const filename = `${Date.now()}-${safeBase}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
    const fullPath = path.join(UPLOADS_DIR, filename);
    await fs.writeFile(fullPath, buffer);
    return `/uploads/${filename}`;
  }
}
