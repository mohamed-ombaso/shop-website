"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = { id: string; name: string | null; email: string };

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      setUser(data.user);
    })();
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="container">
        <div className="bg-white rounded-2xl shadow p-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-slate-600 mt-2">
            {user ? `Welcome, ${user.name || user.email}!` : "Loading..."}
          </p>

          <div className="mt-6 flex gap-3">
            <a href="/" className="btn btn-ghost">Home</a>
            <button onClick={logout} className="btn bg-red-600 text-white hover:bg-red-700">
              Log out
            </button>
          </div>

          {/* Placeholder sections you can fill in later */}
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border">Membership</div>
            <div className="p-4 rounded-xl border">Packages</div>
            <div className="p-4 rounded-xl border">Shipments</div>
          </div>
        </div>
      </div>
    </main>
  );
}
