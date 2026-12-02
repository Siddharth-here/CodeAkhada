import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

function createDb() {
  return postgres({ contract, url: process.env['DATABASE_URL']! });
}

type Db = ReturnType<typeof createDb>;

const globalForDb = globalThis as unknown as { _db?: Db };

export const db: Db = globalForDb._db ?? createDb();

if (process.env.NODE_ENV !== 'production') globalForDb._db = db;