export default function Logos() {
  return (
    <section className="border-y border-slate-100 bg-white">
      <div className="container py-8">
        <p className="text-center text-xs uppercase tracking-widest text-slate-500">
          Trusted by shoppers in 200+ countries
        </p>
        <div className="mt-6 grid grid-cols-2 items-center gap-6 opacity-70 sm:grid-cols-3 md:grid-cols-6">
          {["Amazon","eBay","Walmart","ASOS","Apple","Nike"].map((b) => (
            <div key={b} className="flex h-9 items-center justify-center rounded-md bg-slate-50 text-sm font-semibold text-slate-400">
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
