import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Image as ImageIcon,
  Video,
  Sparkles,
  Wand2,
  Download,
  Repeat,
  Heart,
  Copy,
  Settings2,
  Expand,
  Loader2,
  Shuffle,
  Dice5,
} from "lucide-react";

import Tabs from "@/components/ui/Tabs";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import { Textarea, Select, FieldLabel } from "@/components/ui/Input";
import GeneratedArt from "@/components/ui/GeneratedArt";
import GradientOrbs from "@/components/ui/GradientOrbs";
import {
  IMAGE_RESOLUTIONS,
  MOCK_IMAGES,
  MOCK_STYLES,
  MOCK_VIDEOS,
  VIDEO_LENGTHS,
} from "@/lib/mockData";

const SAMPLE_PROMPTS = [
  "A neon samurai walking through rainy Tokyo, cinematic 35mm",
  "Soft pastel clouds floating over a dreamy pink ocean",
  "Holographic jellyfish drifting through a retrofuturistic city",
  "A lo-fi girl studying at a rainy window, studio ghibli style",
  "Synthwave mountain landscape with a vaporwave sunset",
];

export default function Generate() {
  const [tab, setTab] = useState("image");

  return (
    <section className="relative">
      <GradientOrbs variant="header" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Badge variant="purple" icon={<Sparkles size={12} />}>
              Nova Studio
            </Badge>
            <h1 className="mt-4 font-display font-bold text-3xl sm:text-4xl tracking-tight">
              Create <span className="text-gradient">anything</span>.
            </h1>
            <p className="mt-2 text-secondary max-w-xl">
              Describe what you want to see. Nova handles composition, lighting and style.
            </p>
          </div>

          <Tabs
            size="md"
            value={tab}
            onChange={setTab}
            tabs={[
              { value: "image", label: "Image", icon: <ImageIcon size={14} /> },
              { value: "video", label: "Video", icon: <Video size={14} /> },
            ]}
          />
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {tab === "image" ? (
              <motion.div
                key="image"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <ImageGenerator />
              </motion.div>
            ) : (
              <motion.div
                key="video"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <VideoGenerator />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ------------------ Image Generator ------------------ */
function ImageGenerator() {
  const [prompt, setPrompt] = useState(SAMPLE_PROMPTS[0]);
  const [negative, setNegative] = useState("low-quality, watermark, blurry");
  const [style, setStyle] = useState(MOCK_STYLES[0]);
  const [ratio, setRatio] = useState(IMAGE_RESOLUTIONS[0].id);
  const [count, setCount] = useState(4);
  const [guidance, setGuidance] = useState(7);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(() =>
    MOCK_IMAGES.slice(0, 4).map((m, i) => ({ ...m, seed: i + 1 })),
  );
  const [selected, setSelected] = useState(null);

  const handleGenerate = () => {
    setLoading(true);
    setResults([]);
    window.setTimeout(() => {
      const palette = MOCK_IMAGES;
      const next = Array.from({ length: count }, (_, i) => {
        const base = palette[(i + Math.floor(Math.random() * palette.length)) % palette.length];
        return { ...base, id: `gen-${Date.now()}-${i}`, seed: Math.floor(Math.random() * 999) + 1 };
      });
      setResults(next);
      setLoading(false);
    }, 1500);
  };

  const ratioClass = ratioToClass(ratio);

  return (
    <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
      {/* Left panel */}
      <Card className="p-5 h-fit sticky top-24">
        <FieldLabel hint={`${prompt.length}/500`}>Prompt</FieldLabel>
        <Textarea
          rows={5}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value.slice(0, 500))}
          placeholder="Describe the scene, subject, style and mood…"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SAMPLE_PROMPTS.slice(1, 4).map((p) => (
            <button
              key={p}
              onClick={() => setPrompt(p)}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[11px] text-secondary hover:text-primary hover:border-[color:var(--color-brand-purple)]/50 transition-colors"
            >
              <Wand2 size={10} /> Try this
            </button>
          ))}
          <button
            onClick={() =>
              setPrompt(SAMPLE_PROMPTS[Math.floor(Math.random() * SAMPLE_PROMPTS.length)])
            }
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[11px] text-secondary hover:text-primary transition-colors"
          >
            <Dice5 size={10} /> Surprise me
          </button>
        </div>

        <div className="mt-5">
          <FieldLabel>Negative prompt</FieldLabel>
          <Textarea
            rows={2}
            value={negative}
            onChange={(e) => setNegative(e.target.value)}
            placeholder="Things to avoid…"
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <FieldLabel>Style</FieldLabel>
            <Select value={style} onChange={(e) => setStyle(e.target.value)}>
              {MOCK_STYLES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <FieldLabel>Aspect</FieldLabel>
            <Select value={ratio} onChange={(e) => setRatio(e.target.value)}>
              {IMAGE_RESOLUTIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mt-5">
          <FieldLabel hint={`${count}`}>Variations</FieldLabel>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 4, 6].map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={`h-9 rounded-lg text-sm font-semibold border transition-colors ${
                  count === n
                    ? "grad-purple-pink text-white border-transparent"
                    : "bg-[var(--surface-2)] text-secondary border-[var(--border)] hover:text-primary"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <FieldLabel hint={`${guidance}`}>Creativity</FieldLabel>
          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={guidance}
            onChange={(e) => setGuidance(Number(e.target.value))}
            className="w-full accent-[#8B5CF6]"
          />
          <div className="mt-1 flex justify-between text-[10px] uppercase tracking-wider text-secondary">
            <span>Precise</span>
            <span>Creative</span>
          </div>
        </div>

        <Button
          onClick={handleGenerate}
          className="mt-6 w-full"
          size="lg"
          iconLeft={loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
          disabled={loading || !prompt.trim()}
        >
          {loading ? "Generating…" : "Generate"}
        </Button>

        <div className="mt-3 flex items-center justify-between text-xs text-secondary">
          <span>Credits</span>
          <span>
            <span className="text-primary font-medium">982</span> / 1,000
          </span>
        </div>
      </Card>

      {/* Right panel */}
      <div className="min-h-[520px]">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm text-secondary">
            {loading ? "Creating your variations…" : `${results.length} result${results.length !== 1 ? "s" : ""}`}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" iconLeft={<Settings2 size={14} />}>
              Advanced
            </Button>
            <Button variant="secondary" size="sm" iconLeft={<Shuffle size={14} />} onClick={handleGenerate}>
              Regenerate
            </Button>
          </div>
        </div>

        <div className={`grid gap-4 ${count >= 4 ? "sm:grid-cols-2" : "sm:grid-cols-2"} ${count >= 6 ? "xl:grid-cols-3" : ""}`}>
          {loading
            ? Array.from({ length: count }).map((_, i) => (
                <Card key={i} className={`${ratioClass} p-0`}>
                  <div className="skeleton absolute inset-0" />
                  <div className="absolute left-3 bottom-3 text-[11px] text-secondary/90 flex items-center gap-2">
                    <Loader2 size={12} className="animate-spin text-[#8B5CF6]" />
                    Rendering…
                  </div>
                </Card>
              ))
            : results.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  whileHover={{ y: -4 }}
                  className="group relative"
                >
                  <div
                    className={`relative ${ratioClass} overflow-hidden rounded-2xl border border-[var(--border)]`}
                  >
                    <GeneratedArt
                      seed={r.seed || i + 1}
                      from={r.from}
                      via={r.via}
                      to={r.to}
                      ratio={ratioToArtRatio(ratio)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 inset-x-0 p-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                      <Badge variant="gradient" className="backdrop-blur">{style}</Badge>
                      <div className="flex gap-1.5">
                        <IconBtn title="Expand" onClick={() => setSelected(r)}>
                          <Expand size={14} />
                        </IconBtn>
                        <IconBtn title="Download">
                          <Download size={14} />
                        </IconBtn>
                        <IconBtn title="Like">
                          <Heart size={14} />
                        </IconBtn>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} maxWidth="max-w-4xl">
        {selected && (
          <div className="grid md:grid-cols-[1.2fr_1fr]">
            <div className="relative bg-[var(--surface-2)]">
              <GeneratedArt
                seed={selected.seed || 5}
                from={selected.from}
                via={selected.via}
                to={selected.to}
                ratio={ratioToArtRatio(ratio)}
                className="rounded-none"
              />
            </div>
            <div className="p-6">
              <Badge variant="purple">{selected.style || style}</Badge>
              <h3 className="mt-3 font-display text-xl font-semibold">{selected.title}</h3>
              <p className="mt-3 text-sm text-secondary leading-6">{prompt}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <Stat label="Seed" value={selected.seed} />
                <Stat label="Aspect" value={ratio} />
                <Stat label="Steps" value="28" />
                <Stat label="Model" value="nova-xl-v2" />
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button size="sm" iconLeft={<Download size={14} />}>Download</Button>
                <Button size="sm" variant="secondary" iconLeft={<Repeat size={14} />}>Regenerate</Button>
                <Button size="sm" variant="ghost" iconLeft={<Copy size={14} />}>Copy prompt</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function IconBtn({ children, title, onClick }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white backdrop-blur border border-white/10 hover:bg-black/60 transition-colors"
    >
      {children}
    </button>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-secondary">{label}</div>
      <div className="mt-0.5 text-sm font-medium">{value}</div>
    </div>
  );
}

function ratioToClass(r) {
  switch (r) {
    case "1:1":
      return "aspect-square";
    case "3:4":
      return "aspect-[3/4]";
    case "4:3":
      return "aspect-[4/3]";
    case "16:9":
      return "aspect-video";
    case "9:16":
      return "aspect-[9/16]";
    default:
      return "aspect-square";
  }
}

function ratioToArtRatio(r) {
  if (r === "16:9" || r === "4:3") return "video";
  if (r === "3:4") return "portrait";
  if (r === "9:16") return "vertical";
  return "square";
}

/* ------------------ Video Generator ------------------ */
function VideoGenerator() {
  const [prompt, setPrompt] = useState("Astronaut dancing on Mars at golden hour, cinematic");
  const [style, setStyle] = useState("Cinematic");
  const [length, setLength] = useState("6s");
  const [motion, setMotion] = useState(5);
  const [camera, setCamera] = useState("Dolly");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(MOCK_VIDEOS.slice(0, 2));

  const handleGenerate = () => {
    setLoading(true);
    setProgress(0);
    setResults([]);
    const start = Date.now();
    const id = window.setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / 2600) * 100);
      setProgress(p);
      if (p >= 100) {
        window.clearInterval(id);
        const next = MOCK_VIDEOS.map((v, i) => ({
          ...v,
          id: `v-${Date.now()}-${i}`,
          seed: Math.floor(Math.random() * 999) + 1,
        }));
        setResults(next);
        setLoading(false);
      }
    }, 80);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
      <Card className="p-5 h-fit sticky top-24">
        <FieldLabel hint={`${prompt.length}/500`}>Prompt</FieldLabel>
        <Textarea
          rows={5}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value.slice(0, 500))}
          placeholder="Describe the motion, camera, and scene…"
        />

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <FieldLabel>Style</FieldLabel>
            <Select value={style} onChange={(e) => setStyle(e.target.value)}>
              {["Cinematic", "Anime", "3D Render", "Documentary", "Retro", "Fashion"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
          </div>
          <div>
            <FieldLabel>Length</FieldLabel>
            <Select value={length} onChange={(e) => setLength(e.target.value)}>
              {VIDEO_LENGTHS.map((v) => (
                <option key={v.id} value={v.id}>{v.label}</option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mt-5">
          <FieldLabel>Camera motion</FieldLabel>
          <div className="grid grid-cols-3 gap-2">
            {["Static", "Dolly", "Orbit", "Crane", "Handheld", "Zoom"].map((c) => (
              <button
                key={c}
                onClick={() => setCamera(c)}
                className={`h-9 rounded-lg text-xs font-medium border transition-colors ${
                  camera === c
                    ? "border-[color:var(--color-brand-purple)]/60 bg-[color:var(--color-brand-purple)]/10 text-[#8B5CF6]"
                    : "bg-[var(--surface-2)] text-secondary border-[var(--border)] hover:text-primary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <FieldLabel hint={`${motion}`}>Motion strength</FieldLabel>
          <input
            type="range"
            min={1}
            max={10}
            value={motion}
            onChange={(e) => setMotion(Number(e.target.value))}
            className="w-full accent-[#06B6D4]"
          />
          <div className="mt-1 flex justify-between text-[10px] uppercase tracking-wider text-secondary">
            <span>Subtle</span>
            <span>Intense</span>
          </div>
        </div>

        <Button
          onClick={handleGenerate}
          className="mt-6 w-full"
          variant="cyan"
          size="lg"
          iconLeft={loading ? <Loader2 size={16} className="animate-spin" /> : <Video size={16} />}
          disabled={loading || !prompt.trim()}
        >
          {loading ? "Rendering…" : "Generate video"}
        </Button>

        {loading && (
          <div className="mt-4">
            <div className="h-1.5 w-full rounded-full bg-[var(--surface-2)] overflow-hidden">
              <div
                className="h-full grad-blue-cyan transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-1 text-[11px] text-secondary">{Math.round(progress)}% · About {Math.max(1, Math.round((100 - progress) / 30))}s remaining</div>
          </div>
        )}
      </Card>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm text-secondary">
            {loading ? "Rendering clips…" : `${results.length} clip${results.length !== 1 ? "s" : ""}`}
          </div>
          <Button size="sm" variant="secondary" iconLeft={<Shuffle size={14} />} onClick={handleGenerate}>
            Regenerate
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {loading
            ? Array.from({ length: 2 }).map((_, i) => (
                <Card key={i} className="aspect-video">
                  <div className="skeleton absolute inset-0" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 text-xs text-secondary">
                    <Loader2 size={12} className="animate-spin text-[#06B6D4]" /> Rendering frame {Math.round(progress * 1.2)}
                  </div>
                </Card>
              ))
            : results.map((v, i) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  whileHover={{ y: -4 }}
                  className="relative overflow-hidden rounded-2xl border border-[var(--border)]"
                >
                  <GeneratedArt
                    seed={v.seed || i + 3}
                    from={v.from}
                    via={v.via}
                    to={v.to}
                    ratio="video"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-xl animate-pulse-ring">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-white">{v.title}</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/70">
                        {style} · {v.duration}
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <IconBtn title="Download"><Download size={14} /></IconBtn>
                      <IconBtn title="Like"><Heart size={14} /></IconBtn>
                    </div>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>
    </div>
  );
}
