"use client";

import { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { redirect } from "next/navigation";

export default function RoleGuard({
  role,
  children,
}: {
  role: "admin" | "staff";
  children: ReactNode;
}) {
  const { user } = useAuth();

  if (!user) redirect("/login");
  if (user.role !== role) redirect("/forbidden");

  return <>{children}</>;
}
