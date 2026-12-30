import { AuthUser } from "@/types/auth";

const BASE_URL = process.env.NEXT_PUBLIC_DUMMYJSON_API ?? "https://dummyjson.com";

export async function loginDummyJson(username: string, password: string): Promise<AuthUser> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 30 }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.message || "Sai tài khoản hoặc mật khẩu");
  }
  return data;
}

export async function getMeDummyJson(accessToken: string): Promise<AuthUser> {
  const res = await fetch(`${BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error("Phiên đăng nhập không hợp lệ hoặc đã hết hạn");
  }
  return res.json();
}