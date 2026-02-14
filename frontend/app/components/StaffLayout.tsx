import { ReactNode } from "react";

export default function StaffLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="mb-4 bg-white p-4 rounded shadow">
        <h1 className="text-lg font-bold">Staff Dashboard</h1>
      </header>
      <main>{children}</main>
    </div>
  );
}
