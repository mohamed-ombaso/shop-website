const items = [
  { name: "Lina, Kenya", quote: "Packages arrive faster than expected and consolidation saves me money." },
  { name: "Arun, UAE", quote: "Smooth experience from checkout to delivery. Clear pricing, no surprises." },
  { name: "Maria, Brazil", quote: "Support handled special packing for my cosmetics perfectly." },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50">
      <div className="container py-20">
        <h2 className="section-title text-center">Loved by global shoppers</h2>
        <p className="section-subtitle text-center">Real stories from real customers.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <div key={t.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow">
              <p className="text-slate-700">“{t.quote}”</p>
              <p className="mt-4 text-sm font-medium text-slate-600">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
