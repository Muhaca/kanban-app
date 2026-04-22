import { PrismaClient } from "@prisma/client";

// Pengecekan ketat agar tidak bocor ke browser
if (typeof window !== "undefined") {
  throw new Error("PrismaClient cannot be initialized on the client side.");
}

const prismaClientSingleton = () => {
  return new PrismaClient();
};

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientSingleton | undefined;
};

// Pastikan db hanya diekspor jika di lingkungan server
export const db = globalForPrisma.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;