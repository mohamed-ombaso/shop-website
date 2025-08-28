import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      <div className="container grid gap-10 py-16 md:grid-cols-2 md:items-center lg:py-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 shadow">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Forward packages worldwide
          </div>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Shop anywhere. <br className="hidden sm:block" />
            <span className="text-blue-700">Ship everywhere.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-600">
            Get your own US & UK shipping addresses, consolidate parcels, and enjoy affordable express delivery to your door.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/signup" className="btn bg-blue-600 text-white hover:bg-blue-700">Get started</Link>
            <a href="#pricing" className="btn btn-ghost">See pricing</a>
          </div>
          <p className="mt-3 text-xs text-slate-500">Free account • No hidden fees • Cancel anytime</p>
        </div>

        {/* illustrative panel */}
        <div className="relative">
          <div className="relative h-72 w-full rounded-3xl bg-gradient-to-tr from-blue-600 to-blue-400 shadow md:h-96">
            <div className="absolute inset-4 rounded-2xl bg-white p-4 shadow">
              <div className="grid grid-cols-3 gap-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="h-20 rounded-xl bg-slate-100" />
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-slate-200 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Incoming package</span>
                  <span className="text-slate-500">2.3 kg • 30 × 22 × 12 cm</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 w-2/3 rounded-full bg-blue-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
