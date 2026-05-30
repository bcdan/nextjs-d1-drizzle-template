import bcrypt from "bcryptjs";
import {
  createUser,
  deleteUser,
  getUserByUsername,
} from "@/repositories/users.repository";
import { AuthenticationError, LoginError, UsernameInUseError } from "./errors";
import { UserId, UserSession } from "./types";

export async function registerUserService(username: string, password: string) {
  const existing = await getUserByUsername(username);
  if (existing) throw new UsernameInUseError();

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser(username, passwordHash);
  return { id: user.id, username: user.username };
}

export async function signInService(
  username: string,
  password: string,
): Promise<UserSession> {
  const user = await getUserByUsername(username);
  if (!user) throw new LoginError();

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new LoginError();

  return { id: user.id, username: user.username };
}

export async function deleteUserService(
  authenticatedUser: UserSession,
  targetId: UserId,
) {
  if (authenticatedUser.id !== targetId) throw new AuthenticationError();
  await deleteUser(targetId);
}
