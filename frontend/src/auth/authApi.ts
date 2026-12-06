import axios from "axios";
import type { Credentials, RegistrationData } from "./types";

const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:5288";

export async function register(data: RegistrationData): Promise<void> {
  await axios.post(
    `${apiUrl}/register`,
    { email: data.email, password: data.password },
    { withCredentials: true },
  );
  await login(data);
}

export async function login(data: Credentials): Promise<void> {
  await axios.post(
    `${apiUrl}/login`,
    { email: data.email, password: data.password },
    { withCredentials: true },
  );
}

export async function logout(): Promise<void> {
  await axios.post(`${apiUrl}/logout`, null, { withCredentials: true });
}

export async function getCurrentUser(): Promise<boolean> {
  try {
    await axios.get(`${apiUrl}/me`, { withCredentials: true });
    return true;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return false;
    }

    throw error;
  }
}

export function getAuthErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) {
    return fallback;
  }

  if (error.response?.status === 401) {
    return "Email or password is incorrect.";
  }

  const responseErrors: unknown = error.response?.data;
  if (Array.isArray(responseErrors)) {
    const descriptions = responseErrors.flatMap((entry: unknown) =>
      typeof entry === "object" &&
      entry !== null &&
      "description" in entry &&
      typeof entry.description === "string"
        ? [entry.description]
        : [],
    );
    if (descriptions.length > 0) {
      return descriptions.join(" ");
    }
  }

  return fallback;
}
