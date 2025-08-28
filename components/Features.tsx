import { Package, Scissors, ShieldCheck, CircleDollarSign } from "lucide-react";

const items = [
  { icon: Package, title: "Personal US & UK addresses", desc: "Shop anywhere and ship to your unique suite number." },
  { icon: Scissors, title: "Free consolidation", desc: "Combine multiple packages into one box to save big." },
  { icon: ShieldCheck, title: "Damage-safe repacking", desc: "Pro packing and optional insurance for peace of mind." },
  { icon: CircleDollarSign, title: "Transparent pricing", desc: "Real carrier rates and clear service fees." },
];

export default function Features() {
  return (
    <section id="features" className="bg-white">
      <div className="container py-20">
        <h2 className="section-title text-center">Everything you need to ship smarter</h2>
        <p className="section-subtitle text-center">Powerful tools that make global shopping effortless.</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow">
              <Icon className="h-6 w-6 text-blue-600" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
