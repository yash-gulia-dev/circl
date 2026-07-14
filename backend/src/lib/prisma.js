import { PrismaClient } from "@prisma/client";

// Single shared Prisma instance. In dev, nodemon restarts can otherwise
// spawn multiple clients and exhaust Postgres connections, so we cache
// it on `global` outside production.
const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
