"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  const linkClasses = (path: string) =>
    `block px-3 py-2 rounded mb-2 ${
      pathname === path
        ? "bg-blue-600 text-white"
        : "hover:bg-gray-200"
    }`;

  return (
    <div className="w-64 bg-white shadow-md p-4 flex flex-col justify-between min-h-screen">
      
      <div>
        <h2 className="text-xl font-bold mb-6">Inventory</h2>

        <Link href="/dashboard" className={linkClasses("/dashboard")}>
          Dashboard
        </Link>

        <Link href="/products" className={linkClasses("/products")}>
          Products
        </Link>

        {user?.role === "admin" && (
          <Link href="/users" className={linkClasses("/users")}>
            Users
          </Link>
        )}
      </div>

      <div className="mt-6">
        <div className="text-sm text-gray-500 mb-2">
          Logged in as: <strong>{user?.role}</strong>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
