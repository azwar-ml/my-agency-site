import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// 1. Setup the connection pool using your secure .env link
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// 2. Pass the pool to the Prisma 7 PostgreSQL adapter
const adapter = new PrismaPg(pool);

// 3. Next.js global instance caching
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// 4. Pass the adapter into the PrismaClient (This satisfies Prisma 7's requirement!)
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;