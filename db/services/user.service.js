// db/services/user.service.js
import { createUser } from "../repositories/user.repository.js";

export async function createUserService(userData) {
  const { name, email, username, password } = userData;

  if (!name || !email || !username || !password) {
    throw new Error("Missing required fields");
  }

  return createUser({ name, email, username, password });
}
