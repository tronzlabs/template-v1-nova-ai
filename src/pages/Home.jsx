import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Image as ImageIcon,
  Video,
  Wand2,
  Gauge,
  Palette,
  ShieldCheck,
  Play,
  Star,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import GradientOrbs from "@/components/ui/GradientOrbs";
import GeneratedArt from "@/components/ui/GeneratedArt";
import { MOCK_IMAGES } from "@/lib/mockData";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 },
  }),
};

export default function Home() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <FeatureHighlights />
      <Showcase />
      <CTASection />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <GradientOrbs />
      <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <motion.div variants={fadeUp} initial="hidden" animate="show">
              <Badge variant="purple" icon={<Sparkles size={12} />}>
                Nova v2 · Now with 4K video
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-6 font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02]"
            >
              Turn a prompt into{" "}
              <span className="text-gradient">cinematic</span>
              <br />
              images &amp; videos.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 max-w-xl text-lg text-secondary leading-7"
            >
              Nova is the all-in-one AI studio built for Gen Z creators — design
              posters, ads and short-form videos in seconds. No
              rendering, no friction, just vibes.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link to="/generate">
                <Button size="lg" iconRight={<ArrowRight size={16} />}>
                  Start creating — it&apos;s free
                </Button>
              </Link>
              <Link to="/features">
                <Button size="lg" variant="secondary" iconLeft={<Play size={14} />}>
                  Watch demo
                </Button>
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-8 flex items-center gap-5 text-sm text-secondary"
            >
              <div className="flex -space-x-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-[var(--bg)] ring-1 ring-[var(--border)] overflow-hidden"
                  >
                    <GeneratedArt
                      seed={i + 2}
                      from={MOCK_IMAGES[i].from}
                      via={MOCK_IMAGES[i].via}
                      to={MOCK_IMAGES[i].to}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <span className="text-primary font-medium">4.9</span>
                <span>· Loved by 120k+ creators</span>
              </div>
            </motion.div>
          </div>

          <HeroPreview />
        </div>
      </div>
    </section>
  );
}

function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="relative mx-auto w-full max-w-xl">
        <div className="glass rounded-3xl p-4 shadow-[0_40px_120px_-30px_rgba(139,92,246,0.5)]">
          <div className="flex items-center justify-between px-2 pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-secondary">nova.studio/generate</div>
          </div>

          <div className="rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] p-4">
            <div className="text-xs font-medium uppercase tracking-wider text-secondary">Prompt</div>
            <div className="mt-2 flex items-start gap-3">
              <Sparkles className="shrink-0 text-[#8B5CF6] mt-0.5" size={16} />
              <TypingPrompt />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {MOCK_IMAGES.slice(0, 4).map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <GeneratedArt
                  seed={i + 7}
                  from={img.from}
                  via={img.via}
                  to={img.to}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="absolute -right-8 -bottom-8 hidden sm:block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <Card className="p-4 w-56">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl grad-blue-cyan text-white">
                <Video size={16} />
              </span>
              <div>
                <div className="text-sm font-semibold">Rendered</div>
                <div className="text-xs text-secondary">4K · 12s · MP4</div>
              </div>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
              <motion.div
                className="h-full grad-purple-pink"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.4, delay: 1.1 }}
              />
            </div>
          </Card>
        </motion.div>

        <motion.div
          className="absolute -left-10 -top-8 hidden sm:block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Card className="p-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-medium">Generating</span>
              <span className="text-secondary">· 2.1s</span>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

function TypingPrompt() {
  const text =
    "a cyberpunk samurai in neon-lit Tokyo, cinematic 35mm, rain droplets, vibrant pastel palette";
  return (
    <div className="text-sm leading-6 text-primary">
      {text.split(" ").map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 + i * 0.05, duration: 0.25 }}
          className="mr-1"
        >
          {w}
        </motion.span>
      ))}
      <motion.span
        className="inline-block h-4 w-[2px] ml-0.5 align-middle bg-[#8B5CF6]"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </div>
  );
}

function LogoStrip() {
  const logos = ["Pixelcraft", "Holo Labs", "Northbeat", "Studio 9", "Halocraft", "Fluxline"];
  return (
    <section className="relative border-y border-[var(--border)] bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-medium text-secondary">
          <span className="text-xs uppercase tracking-[0.2em] text-secondary/80">
            Trusted by teams at
          </span>
          {logos.map((l) => (
            <span key={l} className="font-display text-base text-primary/80 hover:text-primary transition-colors">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  {
    icon: <ImageIcon size={18} />,
    title: "Text to Image",
    body: "Render photoreal, anime, 3D or cinematic visuals from a single line of text.",
    gradient: "grad-purple-pink",
  },
  {
    icon: <Video size={18} />,
    title: "Text to Video",
    body: "Produce short-form clips up to 12 seconds in 4K with motion-aware styling.",
    gradient: "grad-purple-cyan",
  },
  {
    icon: <Palette size={18} />,
    title: "Style control",
    body: "Mix presets, LoRAs and reference images for perfectly on-brand outputs.",
    gradient: "grad-blue-cyan",
  },
  {
    icon: <Gauge size={18} />,
    title: "Lightning fast",
    body: "Generations typically finish in under 4 seconds — your ideas at thought-speed.",
    gradient: "grad-purple-pink",
  },
  {
    icon: <Wand2 size={18} />,
    title: "Inline editing",
    body: "Re-light, inpaint, upscale and restyle without leaving the canvas.",
    gradient: "grad-purple-cyan",
  },
  {
    icon: <ShieldCheck size={18} />,
    title: "Safe by default",
    body: "SynthID-ready watermarking, safety filters and private workspaces.",
    gradient: "grad-blue-cyan",
  },
];

function FeatureHighlights() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
      <SectionHeader
        eyebrow="Features"
        title={
          <>
            Everything you need to <span className="text-gradient">create</span>
          </>
        }
        subtitle="A complete creative stack, from a single prompt to a finished post."
      />

      <motion.div
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map((f, i) => (
          <motion.div key={f.title} variants={fadeUp} custom={i}>
            <Card
              hover
              className="group p-6 h-full transition-colors hover:border-[color:var(--color-brand-purple)]/40"
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white ${f.gradient} shadow-[0_10px_30px_-12px_rgba(139,92,246,0.55)]`}
              >
                {f.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-secondary">{f.body}</p>
              <div className="mt-5 flex items-center text-sm font-medium text-[#8B5CF6] opacity-0 transition-opacity group-hover:opacity-100">
                Learn more <ArrowRight size={14} className="ml-1" />
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function Showcase() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
      <SectionHeader
        eyebrow="Made with Nova"
        title={<>A gallery of <span className="text-gradient">one-prompt</span> wonders</>}
        subtitle="Every single artwork below was generated from a single text prompt in the Nova Studio."
      />

      <motion.div
        variants={{ show: { transition: { staggerChildren: 0.05 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-4"
      >
        {MOCK_IMAGES.map((img, i) => (
          <motion.div
            key={img.id}
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="relative overflow-hidden rounded-2xl border border-[var(--border)]"
          >
            <GeneratedArt
              seed={i * 3 + 5}
              from={img.from}
              via={img.via}
              to={img.to}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <div className="text-xs font-medium text-white/90">{img.title}</div>
              <div className="text-[10px] uppercase tracking-wider text-white/70">
                {img.style}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-surface p-10 md:p-16 text-center">
        <div className="absolute inset-0 grad-aurora opacity-80" />
        <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        <div className="relative">
          <Badge variant="gradient">Free forever plan</Badge>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight">
            Your next idea is <span className="text-gradient">one prompt</span> away.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-secondary">
            Join 120,000+ creators using Nova to ship bolder work, faster. Start
            free — no credit card required.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link to="/signup">
              <Button size="lg" iconRight={<ArrowRight size={16} />}>
                Create your first masterpiece
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="secondary">
                See pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <div className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      {eyebrow && (
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B5CF6]">
          {eyebrow}
        </div>
      )}
      <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-secondary text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
