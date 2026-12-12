import * as SecureStore from "expo-secure-store";

const apiUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "");

if (!apiUrl) {
  throw new Error("EXPO_PUBLIC_API_URL is not configured");
}

export type CheckedUser = {
  id: number;
  fio: string;
};

export type AuthenticatedUser = CheckedUser & Record<string, unknown>;

type CheckUserResponse =
  | { success: true; user: CheckedUser }
  | { success: false; message: string };

type LoginResponse =
  | { success: true; user: AuthenticatedUser; token: string }
  | { success: false; message?: string };

export async function checkUser(phone: string): Promise<CheckUserResponse> {
  // The UI keeps the country code outside the input, while the API expects it.
  const normalizedPhone = `7${phone.replace(/\s/g, "")}`;
  const response = await fetch(
    `${apiUrl}/check-user?phone=${encodeURIComponent(normalizedPhone)}`,
  );

  if (response.status === 404) {
    return { success: false, message: "error.notFoundUser" };
  }

  if (!response.ok) {
    throw new Error(`Check user request failed with status ${response.status}`);
  }

  return (await response.json()) as CheckUserResponse;
}

export async function login(
  userId: number,
  password: string,
): Promise<LoginResponse> {
  const response = await fetch(`${apiUrl}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, password }),
  });

  if (!response.ok) {
    throw new Error(`Login request failed with status ${response.status}`);
  }

  return (await response.json()) as LoginResponse;
}

export async function saveSession(token: string, user: AuthenticatedUser) {
  await Promise.all([
    SecureStore.setItemAsync("auth.token", token),
    SecureStore.setItemAsync("auth.user", JSON.stringify(user)),
  ]);
}

export async function getSession() {
  const [token, userJson] = await Promise.all([
    SecureStore.getItemAsync("auth.token"),
    SecureStore.getItemAsync("auth.user"),
  ]);
  if (!token || !userJson) return null;
  try {
    return { token, user: JSON.parse(userJson) as AuthenticatedUser };
  } catch {
    await clearSession();
    return null;
  }
}

export async function getCurrentUser(token: string) {
  const response = await fetch(`${apiUrl}/me`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
  });
  if (!response.ok) return null;
  const data = (await response.json()) as { success?: boolean; user?: AuthenticatedUser };
  return data.success && data.user ? data.user : null;
}

export async function clearSession() {
  await Promise.all([
    SecureStore.deleteItemAsync("auth.token"),
    SecureStore.deleteItemAsync("auth.user"),
  ]);
}
