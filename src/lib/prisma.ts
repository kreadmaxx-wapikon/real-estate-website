import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// Prevent creating multiple PrismaClient instances during dev hot-reloads.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createAdapter() {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) return null;

  const u = new URL(dbUrl);
  const database = u.pathname.replace(/^\//, "");

  // Prisma MariaDB adapter works with MySQL connection strings as well.
  return new PrismaMariaDb({
    host: u.hostname,
    port: u.port ? Number(u.port) : 3306,
    user: decodeURIComponent(u.username),
    password: decodeURIComponent(u.password),
    database,
  });
}

const adapter = createAdapter();
if (!adapter) {
  throw new Error(
    "Missing DATABASE_URL. Set it in proxpert/.env before running Prisma."
  );
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

