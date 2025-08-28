import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-blue-500 text-white">
      <div className="container py-16 text-center">
        <h2 className="section-title">Ready to start shipping smarter?</h2>
        <p className="section-subtitle text-white/90">Create a free account in minutes. No commitment.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/signup" className="btn bg-white text-slate-900 hover:bg-slate-100">Get started free</Link>
          <a href="#pricing" className="btn border border-white/30 bg-transparent text-white hover:bg-white/10">View pricing</a>
        </div>
      </div>
    </section>
  );
}
