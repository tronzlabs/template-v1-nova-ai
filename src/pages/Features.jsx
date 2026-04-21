import { motion } from "framer-motion";
import {
  Image as ImageIcon,
  Video,
  Palette,
  Zap,
  Wand2,
  ShieldCheck,
  Layers,
  Cpu,
  Globe,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import GradientOrbs from "@/components/ui/GradientOrbs";
import GeneratedArt from "@/components/ui/GeneratedArt";
import { SectionHeader } from "@/pages/Home";
import { MOCK_IMAGES } from "@/lib/mockData";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const BIG_FEATURES = [
  {
    icon: <ImageIcon size={20} />,
    gradient: "grad-purple-pink",
    eyebrow: "Text-to-Image",
    title: "Turn thoughts into images — in under 4 seconds.",
    body: "Nova's image engine is tuned for photoreal faces, product shots, and vibrant illustrations. Draft, iterate and publish without leaving the canvas.",
    bullets: [
      "Photoreal, anime, 3D, sketch & more",
      "Multi-aspect rendering up to 4K",
      "Inpainting, outpainting & restyle",
    ],
    demo: (
      <div className="grid grid-cols-2 gap-2">
        {MOCK_IMAGES.slice(0, 4).map((img, i) => (
          <GeneratedArt key={img.id} seed={i + 3} from={img.from} via={img.via} to={img.to} />
        ))}
      </div>
    ),
  },
  {
    icon: <Video size={20} />,
    gradient: "grad-blue-cyan",
    eyebrow: "Text-to-Video",
    title: "Short-form video by AI.",
    body: "Produce polished clips with motion-aware styling, camera control and multi-shot ads. Ship content, not rendering queues.",
    bullets: [
      "Up to 12 seconds, 4K, 30fps",
      "Camera presets: dolly, orbit, crane",
      "Story-mode: multi-shot sequences",
    ],
    demo: (
      <div className="relative aspect-video overflow-hidden rounded-2xl">
        <GeneratedArt seed={91} from="#8B5CF6" via="#EC4899" to="#06B6D4" ratio="video" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-xl animate-pulse-ring">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </div>
      </div>
    ),
  },
  {
    icon: <Palette size={20} />,
    gradient: "grad-purple-cyan",
    eyebrow: "Style control",
    title: "Dial in your brand, not just your prompt.",
    body: "Mix presets, reference images and custom LoRAs for outputs that always look on-brand — without wrangling complex settings.",
    bullets: [
      "Save reusable style presets",
      "Reference image + prompt mixing",
      "Per-team private style libraries",
    ],
    demo: (
      <div className="grid grid-cols-3 gap-2">
        {["Cinematic", "Retro", "Anime", "3D", "Minimal", "Dreamy"].map((s, i) => (
          <motion.div
            key={s}
            whileHover={{ y: -3 }}
            className="relative aspect-square overflow-hidden rounded-xl border border-[var(--border)]"
          >
            <GeneratedArt
              seed={i + 13}
              from={MOCK_IMAGES[i % MOCK_IMAGES.length].from}
              via={MOCK_IMAGES[i % MOCK_IMAGES.length].via}
              to={MOCK_IMAGES[i % MOCK_IMAGES.length].to}
            />
            <div className="absolute bottom-1 left-1 right-1 text-[10px] font-medium text-white/90 bg-black/30 backdrop-blur px-1.5 py-0.5 rounded">
              {s}
            </div>
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    icon: <Zap size={20} />,
    gradient: "grad-purple-pink",
    eyebrow: "Fast generation",
    title: "Thought-speed rendering.",
    body: "Our inference stack runs on dedicated accelerators — median image generation is 2.1 seconds and scales linearly with batch size.",
    bullets: [
      "2.1s median image time",
      "Batch up to 16 variations",
      "Auto-queue & smart scheduling",
    ],
    demo: (
      <div>
        <div className="flex items-end gap-2 h-40">
          {[35, 55, 40, 75, 62, 85, 70, 92, 80, 96].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
              className="flex-1 rounded-t-md grad-purple-pink"
            />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-secondary">
          <span>Renders / sec</span>
          <span className="text-primary">+320% faster than v1</span>
        </div>
      </div>
    ),
  },
];

const EXTRA_FEATURES = [
  { icon: <Wand2 size={18} />, title: "Inline editing", body: "Inpaint, outpaint, upscale and relight in a single canvas." },
  { icon: <Layers size={18} />, title: "Projects & collections", body: "Organize drops, boards and mood films with teammates." },
  { icon: <ShieldCheck size={18} />, title: "Safe by default", body: "SynthID watermarking, policy filters, private workspaces." },
  { icon: <Cpu size={18} />, title: "Nova API", body: "Drop our REST + webhooks into any product in minutes." },
  { icon: <Globe size={18} />, title: "40+ languages", body: "Describe in your language. Nova translates prompts on the fly." },
  { icon: <Sparkles size={18} />, title: "AI Director", body: "Describe a vibe. Nova drafts prompts, moodboards and shots." },
];

export default function Features() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <GradientOrbs />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center">
          <Badge variant="purple" icon={<Sparkles size={12} />}>
            Features
          </Badge>
          <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05]">
            A complete AI studio <br /> for <span className="text-gradient">modern creators</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-secondary text-lg">
            Every tool you need to move from idea to output — beautifully integrated.
          </p>
        </div>
      </section>

      {/* Big feature rows */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {BIG_FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={i}
            className={`grid gap-10 md:grid-cols-2 items-center py-16 ${
              i === 0 ? "pt-0" : ""
            }`}
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white ${f.gradient} shadow-[0_10px_30px_-12px_rgba(139,92,246,0.55)]`}
              >
                {f.icon}
              </div>
              <div className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B5CF6]">
                {f.eyebrow}
              </div>
              <h2 className="mt-2 font-display font-bold text-3xl md:text-4xl tracking-tight leading-tight">
                {f.title}
              </h2>
              <p className="mt-4 text-secondary leading-relaxed">{f.body}</p>
              <ul className="mt-5 space-y-2">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="text-[#8B5CF6]" size={16} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <Card className={`p-5 ${i % 2 === 1 ? "md:order-1" : ""}`}>
              {f.demo}
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <SectionHeader
          eyebrow="More to love"
          title={<>Thoughtful details, <span className="text-gradient">everywhere</span></>}
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXTRA_FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              whileHover={{ y: -4 }}
            >
              <Card className="p-6 h-full hover:border-[color:var(--color-brand-purple)]/40 transition-colors">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[#8B5CF6]">
                  {f.icon}
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-secondary leading-6">{f.body}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-24 text-center">
        <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
          Ready to make <span className="text-gradient">magic</span>?
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/generate"><Button size="lg">Try it free</Button></Link>
          <Link to="/pricing"><Button size="lg" variant="secondary">See pricing</Button></Link>
        </div>
      </section>
    </>
  );
}
