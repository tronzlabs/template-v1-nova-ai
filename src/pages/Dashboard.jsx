import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Image as ImageIcon,
  Video,
  Heart,
  Folder,
  Trash2,
  Sparkles,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Clock,
  Plus,
  TrendingUp,
  Zap,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import Tabs from "@/components/ui/Tabs";
import GeneratedArt from "@/components/ui/GeneratedArt";
import { MOCK_IMAGES, MOCK_VIDEOS } from "@/lib/mockData";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

const SIDEBAR = [
  { icon: <LayoutGrid size={16} />, label: "All creations", value: "all" },
  { icon: <ImageIcon size={16} />, label: "Images", value: "images" },
  { icon: <Video size={16} />, label: "Videos", value: "videos" },
  { icon: <Heart size={16} />, label: "Favorites", value: "favorites" },
  { icon: <Folder size={16} />, label: "Projects", value: "projects" },
  { icon: <Trash2 size={16} />, label: "Trash", value: "trash" },
];

export default function Dashboard() {
  const [active, setActive] = useState("all");
  const [view, setView] = useState("grid");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const imgs = MOCK_IMAGES.map((i, idx) => ({
      ...i,
      type: "image",
      seed: idx + 2,
      date: "2h ago",
    }));
    const vids = MOCK_VIDEOS.map((v, idx) => ({
      ...v,
      type: "video",
      seed: idx + 22,
      date: `${idx + 1}d ago`,
    }));
    let pool = [...imgs, ...vids];
    if (active === "images") pool = imgs;
    if (active === "videos") pool = vids;
    if (active === "favorites") pool = pool.filter((_, i) => i % 3 === 0);
    if (query.trim()) {
      const q = query.toLowerCase();
      pool = pool.filter(
        (i) => i.title.toLowerCase().includes(q) || i.style.toLowerCase().includes(q),
      );
    }
    return pool;
  }, [active, query]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 h-fit">
          <Card className="p-3">
            <Link to="/generate">
              <Button className="w-full mb-3" size="md" iconLeft={<Plus size={14} />}>
                New creation
              </Button>
            </Link>
            <nav className="flex flex-col gap-1">
              {SIDEBAR.map((item) => (
                <button
                  key={item.value}
                  onClick={() => setActive(item.value)}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                    active === item.value
                      ? "bg-[var(--surface-2)] text-primary"
                      : "text-secondary hover:text-primary hover:bg-[var(--surface-2)]",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
                      active === item.value
                        ? "grad-purple-pink text-white"
                        : "bg-[var(--surface-2)] text-secondary group-hover:text-primary",
                    )}
                  >
                    {item.icon}
                  </span>
                  <span className="flex-1 text-left">{item.label}</span>
                </button>
              ))}
            </nav>
          </Card>

          <Card className="p-4 mt-4 relative overflow-hidden">
            <div className="absolute inset-0 grad-aurora opacity-60" />
            <div className="relative">
              <Badge variant="gradient" icon={<Zap size={10} />}>
                Pro
              </Badge>
              <div className="mt-3 text-sm font-semibold">Upgrade to Nova Pro</div>
              <div className="mt-1 text-xs text-secondary">
                10× faster renders, 4K video &amp; private workspaces.
              </div>
              <Link to="/pricing">
                <Button size="sm" className="mt-3 w-full">Upgrade</Button>
              </Link>
            </div>
          </Card>
        </aside>

        {/* Main */}
        <div>
          <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="font-display font-bold text-3xl tracking-tight">
                  Dashboard
                </h1>
                <Badge variant="purple" icon={<Sparkles size={12} />}>
                  {items.length} items
                </Badge>
              </div>
              <p className="mt-1 text-sm text-secondary">
                All your Nova creations in one place.
              </p>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Input
                leftIcon={<Search size={14} />}
                placeholder="Search by title or style…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="md:w-72"
              />
              <Button variant="secondary" size="md" iconLeft={<Filter size={14} />}>
                Filter
              </Button>
            </div>
          </header>

          <StatsRow />

          <div className="mt-8 flex items-center justify-between">
            <Tabs
              size="sm"
              value={active}
              onChange={setActive}
              tabs={[
                { value: "all", label: "All" },
                { value: "images", label: "Images" },
                { value: "videos", label: "Videos" },
                { value: "favorites", label: "Favorites" },
              ]}
            />
            <div className="hidden sm:flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-1">
              <button
                onClick={() => setView("grid")}
                className={cn(
                  "h-8 px-3 rounded-full text-xs font-medium transition-colors",
                  view === "grid" ? "bg-surface text-primary shadow-sm" : "text-secondary",
                )}
              >
                Grid
              </button>
              <button
                onClick={() => setView("list")}
                className={cn(
                  "h-8 px-3 rounded-full text-xs font-medium transition-colors",
                  view === "list" ? "bg-surface text-primary shadow-sm" : "text-secondary",
                )}
              >
                List
              </button>
            </div>
          </div>

          {items.length === 0 ? (
            <EmptyState />
          ) : view === "grid" ? (
            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.04 } } }}
              initial="hidden"
              animate="show"
              className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                  }}
                  whileHover={{ y: -4 }}
                >
                  <Card className="p-0 overflow-hidden transition-colors hover:border-[color:var(--color-brand-purple)]/40">
                    <div className="relative">
                      <GeneratedArt
                        seed={item.seed + i}
                        from={item.from}
                        via={item.via}
                        to={item.to}
                        ratio={item.type === "video" ? "video" : "square"}
                      />
                      <div className="absolute top-2 left-2 flex items-center gap-1.5">
                        <Badge
                          variant={item.type === "video" ? "cyan" : "purple"}
                          icon={item.type === "video" ? <Video size={10} /> : <ImageIcon size={10} />}
                        >
                          {item.type}
                        </Badge>
                      </div>
                      {item.type === "video" && (
                        <div className="absolute top-2 right-2">
                          <Badge>{item.duration}</Badge>
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <div className="text-sm font-medium truncate">{item.title}</div>
                      <div className="mt-0.5 flex items-center justify-between text-[11px] text-secondary">
                        <span>{item.style}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={10} /> {item.date}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center gap-1">
                        <button className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-secondary hover:text-primary hover:border-[color:var(--color-brand-purple)]/60 transition-colors">
                          <Download size={12} />
                        </button>
                        <button className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-secondary hover:text-primary hover:border-[color:var(--color-brand-pink)]/60 transition-colors">
                          <Heart size={12} />
                        </button>
                        <button className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-secondary hover:text-primary transition-colors">
                          <MoreHorizontal size={12} />
                        </button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-surface">
              <div className="grid grid-cols-[80px_1fr_120px_100px_100px_40px] items-center px-4 py-3 text-[11px] uppercase tracking-wider text-secondary border-b border-[var(--border)]">
                <span>Preview</span>
                <span>Title</span>
                <span>Style</span>
                <span>Type</span>
                <span>Created</span>
                <span></span>
              </div>
              {items.map((item, i) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[80px_1fr_120px_100px_100px_40px] items-center gap-3 px-4 py-2.5 border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--surface-2)] transition-colors"
                >
                  <div className="h-10 w-14 overflow-hidden rounded-md">
                    <GeneratedArt seed={item.seed + i} from={item.from} via={item.via} to={item.to} ratio="video" />
                  </div>
                  <div className="text-sm font-medium truncate">{item.title}</div>
                  <div className="text-xs text-secondary">{item.style}</div>
                  <div>
                    <Badge variant={item.type === "video" ? "cyan" : "purple"}>{item.type}</Badge>
                  </div>
                  <div className="text-xs text-secondary">{item.date}</div>
                  <button className="inline-flex h-7 w-7 items-center justify-center rounded-md text-secondary hover:text-primary">
                    <MoreHorizontal size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StatsRow() {
  const stats = [
    { label: "Creations", value: "1,284", delta: "+18%", tone: "purple", icon: <Sparkles size={14} /> },
    { label: "Renders this month", value: "362", delta: "+9%", tone: "pink", icon: <TrendingUp size={14} /> },
    { label: "Minutes saved", value: "214h", delta: "", tone: "cyan", icon: <Clock size={14} /> },
    { label: "Credits left", value: "982", delta: "/ 1,000", tone: "blue", icon: <Zap size={14} /> },
  ];
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label} className="p-4 flex items-center gap-3">
          <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-white ${toneGrad(s.tone)}`}>
            {s.icon}
          </div>
          <div className="min-w-0">
            <div className="text-xs text-secondary">{s.label}</div>
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span className="text-lg font-semibold">{s.value}</span>
              {s.delta && <span className="text-[11px] text-emerald-500">{s.delta}</span>}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

function toneGrad(t) {
  return {
    purple: "grad-purple-pink",
    pink: "grad-purple-pink",
    cyan: "grad-blue-cyan",
    blue: "grad-purple-cyan",
  }[t];
}

function EmptyState() {
  return (
    <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border)] bg-surface/50 py-20 text-center">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl grad-purple-pink text-white">
        <Sparkles size={22} />
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">No creations yet</h3>
      <p className="mt-1 text-sm text-secondary max-w-sm">
        When you generate images or videos, they'll appear here. Ready to make something?
      </p>
      <Link to="/generate" className="mt-5">
        <Button iconLeft={<Plus size={14} />}>Start creating</Button>
      </Link>
    </div>
  );
}
