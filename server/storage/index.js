import { JsonFileStore } from './jsonStore.js';
import { SupabaseStore } from './supabaseStore.js';

/**
 * Selects SupabaseStore when SUPABASE_URL and (SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY) are set;
 * otherwise defaults to zero-config JsonFileStore.
 */
export async function createStorage() {
  const jsonStore = new JsonFileStore();
  if (process.env.STORAGE_MODE === 'json') {
    await jsonStore.init();
    console.log('[Storage] Using Server JSON Database (STORAGE_MODE=json)');
    return jsonStore;
  }

  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || process.env.SUPABASE_ANON_KEY?.trim();

  if (supabaseUrl && supabaseKey) {
    const supabaseStore = new SupabaseStore({
      url: supabaseUrl,
      apiKey: supabaseKey,
      table: process.env.SUPABASE_TABLE?.trim() || 'portfolio_data',
      bucket: process.env.SUPABASE_STORAGE_BUCKET?.trim() || 'portfolio-images',
      fallbackStore: jsonStore,
    });
    try {
      await supabaseStore.init();
      console.log(
        `[Storage] Connected to Supabase (${supabaseStore.table}, bucket: ${supabaseStore.bucket})`
      );
      return supabaseStore;
    } catch (err) {
      console.warn(
        '[Storage] Supabase init warning (fallback active until portfolio_data table exists):',
        err.message
      );
      // Keep returning supabaseStore so once the user runs supabase/schema.sql,
      // subsequent saves/reads automatically hit Supabase without restarting the server!
      return supabaseStore;
    }
  }

  await jsonStore.init();
  console.log('[Storage] Using Server JSON Database (server/data/portfolio.json)');
  return jsonStore;
}
