import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    features: ["US & UK addresses", "30 days storage", "Email support", "Real-time tracking"],
    href: "/signup",
    highlight: false,
  },
  {
    name: "Premium",
    price: "$9",
    period: "/mo",
    features: ["Everything in Starter", "Free consolidation", "Priority processing", "Discounted rates"],
    href: "/signup",
    highlight: true,
  },
  {
    name: "Business",
    price: "$39",
    period: "/mo",
    features: ["Everything in Premium", "Multi-user access", "Customs assistance", "Dedicated support"],
    href: "#contact",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white">
      <div className="container py-20">
        <h2 className="section-title text-center">Simple pricing</h2>
        <p className="section-subtitle text-center">Start free. Upgrade anytime.</p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <Card key={t.name} className={t.highlight ? "border-blue-300 shadow-lg" : ""}>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold">{t.name}</h3>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-extrabold">{t.price}</span>
                  {t.period && <span className="text-slate-600">{t.period}</span>}
                </div>
                <ul className="mt-6 space-y-2 text-sm text-slate-700">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-blue-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href={t.href} className="mt-6 block">
                  <Button className={`w-full ${t.highlight ? "" : "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50"}`}>
                    {t.name === "Business" ? "Talk to sales" : "Get started"}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
