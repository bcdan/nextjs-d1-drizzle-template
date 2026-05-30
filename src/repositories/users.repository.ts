import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { users } from "@/db/schema";
import { UserId } from "@/services/types";

export async function getUserById(id: UserId) {
  const db = getDb();
  return db.query.users.findFirst({ where: eq(users.id, id) });
}

export async function getUserByUsername(username: string) {
  const db = getDb();
  return db.query.users.findFirst({ where: eq(users.username, username) });
}

export async function createUser(username: string, passwordHash: string) {
  const db = getDb();
  const [user] = await db.insert(users).values({ username, passwordHash }).returning();
  return user;
}

export async function deleteUser(id: UserId) {
  const db = getDb();
  await db.delete(users).where(eq(users.id, id));
}
