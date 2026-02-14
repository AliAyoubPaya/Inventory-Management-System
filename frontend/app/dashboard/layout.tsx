"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login");
    }
  }, []);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar here */}
      <div className="w-64 bg-white shadow">Sidebar</div>

      <main className="flex-1 bg-gray-100 p-6">{children}</main>
    </div>
  );
}
