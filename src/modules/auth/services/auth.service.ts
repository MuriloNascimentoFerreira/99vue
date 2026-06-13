import type { User } from "../model/user";

export interface LoginCredentials {
  email: string;
  password: string;
}

export async function loginWithCredentials(
  credentials: LoginCredentials,
): Promise<User> {
  // Replace this mock with a real HTTP request when connecting an API.
  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    id: "1",
    name: "John Doe",
    email: credentials.email,
  };
}

export async function logoutSession(): Promise<void> {
  // Replace this mock with a real logout/session invalidation request.
  await new Promise((resolve) => setTimeout(resolve, 300));
}
