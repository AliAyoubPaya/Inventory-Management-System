"use client";

import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold">
        Welcome {user?.role === "admin" ? "Admin" : "Staff"}
      </h1>
    </div>
  );
}
