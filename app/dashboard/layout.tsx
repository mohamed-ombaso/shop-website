import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-6">
        <h1 className="text-xl font-bold">My Dashboard</h1>
        <nav className="flex flex-col space-y-4">
          <Link href="/dashboard">🏠 Home</Link>
          <Link href="/dashboard/membership">💳 Membership</Link>
          <Link href="/dashboard/packages">📦 Packages</Link>
          <Link href="/dashboard/shipments">🚚 Shipments</Link>
          <Link href="/dashboard/tracking">🗺️ Tracking Map</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-8">{children}</main>
    </div>
  );
}
