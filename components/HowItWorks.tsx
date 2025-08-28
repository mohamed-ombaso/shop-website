const steps = [
  { num: 1, title: "Sign up", desc: "Open a free account and get your unique suite numbers." },
  { num: 2, title: "Shop & ship", desc: "Use your address at checkout. We notify you when packages arrive." },
  { num: 3, title: "Consolidate", desc: "Combine, repack, add photos or special instructions." },
  { num: 4, title: "We deliver", desc: "Choose a carrier and get fast delivery to your door." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-slate-50">
      <div className="container py-20">
        <h2 className="section-title text-center">How it works</h2>
        <p className="section-subtitle text-center">From checkout to your door in four simple steps.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((s) => (
            <div key={s.num} className="rounded-3xl border border-slate-200 bg-white p-6 shadow">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">{s.num}</div>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
