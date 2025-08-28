const faqs = [
  { q: "Which countries do you ship to?", a: "We deliver to 200+ countries. Carrier availability varies by destination." },
  { q: "How do I get my US/UK address?", a: "Create a free account and we assign unique suite numbers at our hubs." },
  { q: "Can you consolidate multiple packages?", a: "Yes! Consolidation is included on Premium, available for Starter." },
  { q: "What about customs duties?", a: "Duties/taxes depend on your country and declared value. We guide you." },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-white">
      <div className="container py-20">
        <h2 className="section-title text-center">Frequently asked questions</h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 rounded-3xl border border-slate-200">
          {faqs.map(({ q, a }) => (
            <details key={q} className="p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer list-none font-medium">{q}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
