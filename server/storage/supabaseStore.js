import crypto from 'node:crypto';
import { createDefaultPortfolio } from '../data/defaultPortfolio.js';

/**
 * Supabase REST & Storage Adapter.
 * Uses table 'portfolio_data' (row id = 1, jsonb column 'content')
 * and public Storage bucket 'portfolio-images'.
 */
export class SupabaseStore {
  constructor({
    url,
    apiKey,
    table = 'portfolio_data',
    bucket = 'portfolio-images',
    fallbackStore,
  }) {
    this.provider = 'supabase';
    this.url = url.replace(/\/+$/, '');
    this.key = apiKey;
    this.table = table;
    this.bucket = bucket;
    this.fallbackStore = fallbackStore;
    this.tableReady = true;
    this.lastError = null;
  }

  get headers() {
    const headers = {
      apikey: this.key,
      'Content-Type': 'application/json',
    };
    if (this.key && !/^sb_(publishable|secret)_/.test(this.key)) {
      headers.Authorization = `Bearer ${this.key}`;
    }
    return headers;
  }

  async init() {
    await this.fallbackStore.init();
    try {
      const existing = await this.readRow();
      this.tableReady = true;
      this.lastError = null;
      if (!existing) {
        const seeded = createDefaultPortfolio();
        await this.writeRow(seeded).catch(() => {
          // If RLS prevents anon seeding before policies are added, read fallback still works
        });
      }
    } catch (err) {
      this.tableReady = false;
      this.lastError = err.message;
      throw err;
    }
  }

  getInfo() {
    if (!this.tableReady) {
      return {
        provider: 'json-file',
        label: 'Supabase Table Missing (Local Backup Active)',
        persistent: true,
        description: `Create '${this.table}' in Supabase SQL Editor (supabase/schema.sql) to sync to Supabase.`,
      };
    }
    return {
      provider: 'supabase',
      label: `Supabase Cloud (${this.table})`,
      persistent: true,
      description: `Connected to ${this.url} • Table '${this.table}' (id=1) & bucket '${this.bucket}'.`,
    };
  }

  async readRow() {
    const res = await fetch(
      `${this.url}/rest/v1/${encodeURIComponent(this.table)}?id=eq.1&select=content`,
      { headers: this.headers }
    );
    if (!res.ok) {
      throw new Error(`Supabase read failed (${res.status}): ${await res.text()}`);
    }
    const rows = await res.json();
    return rows.length > 0 ? rows[0].content : null;
  }

  async writeRow(portfolioContent) {
    const res = await fetch(`${this.url}/rest/v1/${encodeURIComponent(this.table)}`, {
      method: 'POST',
      headers: {
        ...this.headers,
        Prefer: 'resolution=merge-duplicates,return=representation',
      },
      body: JSON.stringify({
        id: 1,
        content: portfolioContent,
        updated_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      throw new Error(`Supabase write failed (${res.status}): ${await res.text()}`);
    }
    return portfolioContent;
  }

  async getPortfolio() {
    try {
      const data = await this.readRow();
      this.tableReady = true;
      this.lastError = null;
      if (data) return data;
      const seeded = createDefaultPortfolio();
      await this.writeRow(seeded).catch(() => {});
      return seeded;
    } catch (err) {
      this.tableReady = false;
      this.lastError = err.message;
      return this.fallbackStore.getPortfolio();
    }
  }

  async savePortfolio(portfolioData) {
    const updated = {
      ...portfolioData,
      updatedAt: new Date().toISOString(),
    };
    // Always mirror to local fallback JSON as an extra safety copy
    await this.fallbackStore.savePortfolio(updated).catch(() => {});
    await this.writeRow(updated);
    this.tableReady = true;
    this.lastError = null;
    return updated;
  }

  async resetPortfolio() {
    const seeded = createDefaultPortfolio();
    await this.fallbackStore.savePortfolio(seeded).catch(() => {});
    await this.writeRow(seeded);
    this.tableReady = true;
    this.lastError = null;
    return seeded;
  }

  async getAuthConfig() {
    return this.fallbackStore.getAuthConfig();
  }

  async saveAuthConfig(config) {
    return this.fallbackStore.saveAuthConfig(config);
  }

  async getMessages() {
    try {
      const res = await fetch(
        `${this.url}/rest/v1/portfolio_messages?select=*&order=created_at.desc`,
        { headers: this.headers }
      );
      if (res.ok) {
        const rows = await res.json();
        return rows.map((row) => ({
          id: row.id,
          name: row.name,
          email: row.email,
          subject: row.subject,
          message: row.message,
          read: row.read,
          createdAt: row.created_at,
        }));
      }
    } catch {
      // Fall back to local messages store if table doesn't exist
    }
    return this.fallbackStore.getMessages();
  }

  async addMessage(message) {
    const record = {
      id: `msg-${crypto.randomUUID()}`,
      name: message.name,
      email: message.email,
      subject: message.subject,
      message: message.message,
      read: false,
      created_at: new Date().toISOString(),
    };

    try {
      const res = await fetch(`${this.url}/rest/v1/portfolio_messages`, {
        method: 'POST',
        headers: { ...this.headers, Prefer: 'return=representation' },
        body: JSON.stringify(record),
      });
      if (res.ok) {
        return {
          ...message,
          id: record.id,
          read: false,
          createdAt: record.created_at,
        };
      }
    } catch {
      // Fall back to local messages store
    }
    return this.fallbackStore.addMessage(message);
  }

  async updateMessage(id, patch) {
    try {
      const res = await fetch(
        `${this.url}/rest/v1/portfolio_messages?id=eq.${encodeURIComponent(id)}`,
        {
          method: 'PATCH',
          headers: { ...this.headers, Prefer: 'return=representation' },
          body: JSON.stringify({ read: Boolean(patch.read) }),
        }
      );
      if (res.ok) {
        const rows = await res.json();
        if (rows[0]) return rows[0];
      }
    } catch {
      // Fall back to local messages store
    }
    return this.fallbackStore.updateMessage(id, patch);
  }

  async deleteMessage(id) {
    try {
      const res = await fetch(
        `${this.url}/rest/v1/portfolio_messages?id=eq.${encodeURIComponent(id)}`,
        { method: 'DELETE', headers: this.headers }
      );
      if (res.ok) return true;
    } catch {
      // Fall back
    }
    return this.fallbackStore.deleteMessage(id);
  }

  async saveUpload({ originalName, ext, mimeType, buffer }) {
    const safeBase = String(originalName || 'asset')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 32)
      .toLowerCase();
    const objectPath = `${Date.now()}-${safeBase}-${crypto.randomBytes(4).toString('hex')}.${ext}`;

    const uploadRes = await fetch(
      `${this.url}/storage/v1/object/${encodeURIComponent(this.bucket)}/${objectPath}`,
      {
        method: 'POST',
        headers: {
          ...this.headers,
          'Content-Type': mimeType,
          'x-upsert': 'true',
        },
        body: buffer,
      }
    );

    if (!uploadRes.ok) {
      const errText = await uploadRes.text();
      throw new Error(`Supabase Storage upload failed (${uploadRes.status}): ${errText}`);
    }

    return `${this.url}/storage/v1/object/public/${this.bucket}/${objectPath}`;
  }
}
