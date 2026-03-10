#!/usr/bin/env node
/**
 * Ejecuta setup-vehicles.sql en Supabase.
 * Opciones (una requerida):
 *   DATABASE_URL - Connection string (Supabase Dashboard → Database → Connection string URI)
 *   SUPABASE_ACCESS_TOKEN - Personal Access Token (Dashboard → Account → Access Tokens)
 */
import pg from 'pg';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

// Cargar .env
try {
  const env = readFileSync(join(root, '.env'), 'utf8');
  for (const line of env.split('\n')) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
  }
} catch {}

async function runViaManagementApi(sql) {
  const token = process.env.SUPABASE_ACCESS_TOKEN;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!token || !url) return null;
  const ref = url.match(/https:\/\/([^.]+)\.supabase\.co/)?.[1];
  if (!ref) return null;

  const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: sql }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Management API ${res.status}: ${text}`);
  }
  return true;
}

async function runViaPg(sql) {
  const url = process.env.DATABASE_URL;
  if (!url) return null;

  const client = new pg.Client({ connectionString: url });
  await client.connect();
  try {
    await client.query(sql);
    return true;
  } finally {
    await client.end();
  }
}

async function main() {
  const sql = readFileSync(join(root, 'supabase', 'setup-vehicles.sql'), 'utf8');

  if (process.env.SUPABASE_ACCESS_TOKEN) {
    await runViaManagementApi(sql);
    console.log('✓ Setup aplicado (Management API). Tabla vehicles creada.');
    return;
  }

  if (process.env.DATABASE_URL) {
    await runViaPg(sql);
    console.log('✓ Setup aplicado (pg). Tabla vehicles creada.');
    return;
  }

  console.error('Falta DATABASE_URL o SUPABASE_ACCESS_TOKEN en .env');
  console.error('');
  console.error('Opción 1 - DATABASE_URL: Supabase Dashboard → Project Settings → Database → Connection string (URI)');
  console.error('Opción 2 - SUPABASE_ACCESS_TOKEN: Supabase Dashboard → Account → Access Tokens (crear PAT)');
  process.exit(1);
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
