// app/admin/dashboard/page.tsx

import StaffLayout from "@/app/components/StaffLayout";

export default function StaffDashboard() {
  return (
    <StaffLayout>
      <h2 className="text-2xl font-bold mb-4">Staff Dashboard</h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">Users: 120</div>
        <div className="bg-white p-4 rounded shadow">Inventory: 450</div>
        <div className="bg-white p-4 rounded shadow">Sales: $10,000</div>
      </div>
    </StaffLayout>
  );
}
