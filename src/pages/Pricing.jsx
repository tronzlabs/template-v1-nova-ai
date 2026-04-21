import { useState } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { Check, Sparkles, Zap, Crown, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import GradientOrbs from "@/components/ui/GradientOrbs";
import { SectionHeader } from "@/pages/Home";
import { cn } from "@/lib/cn";

const PLANS = [
  {
    id: "free",
    name: "Free",
    icon: <Sparkles size={16} />,
    blurb: "For getting a feel for the magic.",
    priceMonthly: 0,
    priceYearly: 0,
    cta: "Start free",
    gradient: "grad-blue-cyan",
    features: [
      "100 image credits / month",
      "720p videos, 4s max",
      "Basic styles & presets",
      "Community support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    icon: <Zap size={16} />,
    blurb: "For creators shipping every day.",
    priceMonthly: 19,
    priceYearly: 15,
    cta: "Upgrade to Pro",
    popular: true,
    gradient: "grad-purple-pink",
    features: [
      "2,000 image credits / month",
      "4K videos up to 12 seconds",
      "All styles, LoRAs, reference mixing",
      "Commercial license",
      "Priority rendering queue",
      "Private workspaces",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: <Building2 size={16} />,
    blurb: "For teams shipping at scale.",
    priceMonthly: "Custom",
    priceYearly: "Custom",
    cta: "Contact sales",
    gradient: "grad-purple-cyan",
    features: [
      "Unlimited credits pool",
      "Custom models & fine-tuning",
      "SSO, SCIM, audit logs",
      "Dedicated infrastructure",
      "99.99% uptime SLA",
      "White-glove onboarding",
    ],
  },
];

export default function Pricing() {
  const [cycle, setCycle] = useState("monthly");

  return (
    <>
      <section className="relative overflow-hidden">
        <GradientOrbs variant="header" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-10 text-center">
          <Badge variant="purple" icon={<Sparkles size={12} />}>
            Simple, transparent pricing
          </Badge>
          <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05]">
            Pay for what you <span className="text-gradient">create</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-secondary text-lg">
            Start on Free, upgrade when you're ready. No lock-in, cancel anytime.
          </p>

          <BillingToggle value={cycle} onChange={setCycle} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid gap-6 md:grid-cols-3 items-stretch">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="h-full"
            >
              <Card
                className={cn(
                  "relative p-7 h-full flex flex-col transition-all",
                  plan.popular && "border-[color:var(--color-brand-purple)]/60 shadow-[0_30px_80px_-30px_rgba(139,92,246,0.55)]",
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="gradient" icon={<Crown size={10} />}>
                      Most popular
                    </Badge>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-white ${plan.gradient}`}>
                    {plan.icon}
                  </span>
                  <div>
                    <div className="text-lg font-semibold">{plan.name}</div>
                    <div className="text-xs text-secondary">{plan.blurb}</div>
                  </div>
                </div>

                <div className="mt-7">
                  <PlanPrice plan={plan} cycle={cycle} />
                </div>

                <ul className="mt-7 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span className={cn(
                        "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white",
                        plan.gradient,
                      )}>
                        <Check size={12} />
                      </span>
                      <span className="text-primary/90">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link to={plan.id === "enterprise" ? "/contact" : "/signup"}>
                    <Button
                      size="lg"
                      variant={plan.popular ? "primary" : "secondary"}
                      className="w-full"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <CompareTable />

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24">
        <SectionHeader
          eyebrow="FAQ"
          title={<>Questions? <span className="text-gradient">We've got you.</span></>}
        />
        <div className="mt-10 space-y-3">
          {FAQ.map((q, i) => (
            <FaqItem key={q.q} item={q} defaultOpen={i === 0} />
          ))}
        </div>
      </section>
    </>
  );
}

function PlanPrice({ plan, cycle }) {
  if (typeof plan.priceMonthly !== "number") {
    return (
      <div className="flex items-baseline gap-2">
        <span className="font-display text-4xl font-bold">Custom</span>
        <span className="text-sm text-secondary">pricing</span>
      </div>
    );
  }
  const amount = cycle === "yearly" ? plan.priceYearly : plan.priceMonthly;
  return (
    <div>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-5xl font-bold">
          ${amount}
        </span>
        <span className="text-sm text-secondary">
          / mo{cycle === "yearly" ? ", billed yearly" : ""}
        </span>
      </div>
      {cycle === "yearly" && plan.priceMonthly > 0 && (
        <div className="mt-1 text-xs text-emerald-500">
          Save ${(plan.priceMonthly - plan.priceYearly) * 12}/year
        </div>
      )}
    </div>
  );
}

function BillingToggle({ value, onChange }) {
  return (
    <div className="mt-8 inline-flex items-center gap-2">
      <LayoutGroup id="billing">
        <div className="relative inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-1">
          {["monthly", "yearly"].map((c) => (
            <button
              key={c}
              onClick={() => onChange(c)}
              className={cn(
                "relative h-9 px-5 text-sm font-medium rounded-full transition-colors",
                value === c ? "text-white" : "text-secondary hover:text-primary",
              )}
            >
              {value === c && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full grad-purple-pink"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 capitalize">{c}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <Badge variant="cyan">Save 20%</Badge>
    </div>
  );
}

function CompareTable() {
  const rows = [
    { label: "Monthly image credits", free: "100", pro: "2,000", ent: "Unlimited" },
    { label: "Max video length", free: "4s · 720p", pro: "12s · 4K", ent: "Custom" },
    { label: "Commercial license", free: "—", pro: "✓", ent: "✓" },
    { label: "Private workspaces", free: "—", pro: "✓", ent: "✓" },
    { label: "Custom fine-tuning", free: "—", pro: "—", ent: "✓" },
    { label: "SSO & SCIM", free: "—", pro: "—", ent: "✓" },
    { label: "Priority support", free: "—", pro: "✓", ent: "Dedicated" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24">
      <SectionHeader eyebrow="Compare plans" title={<>See everything <span className="text-gradient">side-by-side</span></>} />
      <Card className="mt-10 overflow-hidden">
        <div className="grid grid-cols-4 items-center gap-3 px-6 py-4 text-sm font-semibold border-b border-[var(--border)]">
          <span className="text-secondary text-xs uppercase tracking-wider">Feature</span>
          <span>Free</span>
          <span className="flex items-center gap-2">
            Pro <Badge variant="gradient">Popular</Badge>
          </span>
          <span>Enterprise</span>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-4 items-center gap-3 px-6 py-3.5 text-sm border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--surface-2)] transition-colors">
            <span className="text-secondary">{r.label}</span>
            <span>{r.free}</span>
            <span className="font-medium">{r.pro}</span>
            <span>{r.ent}</span>
          </div>
        ))}
      </Card>
    </section>
  );
}

const FAQ = [
  { q: "Can I use my generations commercially?", a: "Yes, on Pro and Enterprise plans you get a full commercial license with watermark-free exports." },
  { q: "What happens if I run out of credits?", a: "You can either upgrade, buy credit packs, or wait until your monthly reset. We'll never charge you without permission." },
  { q: "Do you offer educational discounts?", a: "Students and teachers get 50% off Pro with a verified .edu email — contact our team to apply." },
  { q: "Is my data used to train models?", a: "No. Nova never trains on your private generations or prompts. Enterprise plans include additional compliance guarantees." },
];

function FaqItem({ item, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <Card className="p-0 overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="font-medium">{item.q}</span>
        <span
          className={cn(
            "inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] transition-transform",
            open && "rotate-45 grad-purple-pink text-white border-transparent",
          )}
        >
          <span className="text-lg leading-none">+</span>
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 text-sm text-secondary leading-6">{item.a}</div>
      </motion.div>
    </Card>
  );
}
