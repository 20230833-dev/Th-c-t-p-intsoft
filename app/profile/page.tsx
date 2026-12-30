"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMeDummyJson } from "@/services/auth.service";
import { AuthUser } from "@/types/auth";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    if (!token) {
      setError("Bạn chưa đăng nhập.");
      setLoading(false);
      return;
    }

    getMeDummyJson(token)
      .then((data) => setUser(data))
      .catch((err) => {
        sessionStorage.removeItem("accessToken");
        setError(err instanceof Error ? err.message : "Lỗi xác thực");
      })
      .finally(() => setLoading(false));
  }, []);

  function handleLogout() {
    sessionStorage.removeItem("accessToken");
    router.push("/login");
  }

  if (loading) return <p className="p-8 text-center text-gray-500">Đang tải thông tin...</p>;

  if (error || !user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
        <p className="text-red-600">{error || "Không có dữ liệu người dùng"}</p>
        <button
          onClick={() => router.push("/login")}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white"
        >
          Quay lại đăng nhập
        </button>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm space-y-4 rounded-xl bg-white p-6 text-center shadow-md">
        <img
          src={user.image}
          alt={user.username}
          className="mx-auto h-20 w-20 rounded-full border object-cover"
        />
        <div>
          <h1 className="text-lg font-bold text-gray-800">
            {user.firstName} {user.lastName}
          </h1>
          <p className="text-sm text-gray-500">@{user.username}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Đăng xuất
        </button>
      </div>
    </main>
  );
}