import { motion } from "framer-motion";
import { Heart, Users, Sparkles, Rocket, Globe } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import GradientOrbs from "@/components/ui/GradientOrbs";
import GeneratedArt from "@/components/ui/GeneratedArt";
import { SectionHeader } from "@/pages/Home";
import { Link } from "react-router-dom";
import { MOCK_IMAGES } from "@/lib/mockData";

const TEAM = [
  { name: "Alex Rivera", role: "Founder · CEO", from: "#8B5CF6", via: "#EC4899", to: "#06B6D4" },
  { name: "Jules Tanaka", role: "Head of Design", from: "#06B6D4", via: "#3B82F6", to: "#8B5CF6" },
  { name: "Priya Shah", role: "ML Research", from: "#EC4899", via: "#F59E0B", to: "#8B5CF6" },
  { name: "Leo Hwang", role: "Infra Engineering", from: "#60A5FA", via: "#A78BFA", to: "#F472B6" },
];

const VALUES = [
  { icon: <Heart size={18} />, title: "Creators first", body: "Every roadmap item starts with a creator problem." },
  { icon: <Sparkles size={18} />, title: "Delight in the details", body: "We sweat micro-interactions so you don't have to." },
  { icon: <Rocket size={18} />, title: "Ship the magic", body: "Build fast, iterate faster, keep the wonder." },
  { icon: <Globe size={18} />, title: "Accessible to all", body: "A free tier, 40+ languages, no gatekeeping." },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden">
        <GradientOrbs />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center">
          <Badge variant="purple" icon={<Sparkles size={12} />}>Our story</Badge>
          <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05]">
            Building the <span className="text-gradient">creative OS</span><br /> for the next generation.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-secondary text-lg">
            Nova started in a tiny apartment in 2023 with one obsession — making
            creative tools feel less like software and more like a superpower.
            Today we're a small, weird, relentless team building the studio of the future.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/signup"><Button size="lg">Join us</Button></Link>
            <Link to="/contact"><Button size="lg" variant="secondary">Say hi</Button></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "120k+", v: "Creators" },
            { k: "48M+", v: "Renders" },
            { k: "40+", v: "Languages" },
            { k: "99.99%", v: "Uptime" },
          ].map((s, i) => (
            <motion.div
              key={s.v}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className="p-6 text-center">
                <div className="font-display text-4xl font-bold text-gradient">{s.k}</div>
                <div className="mt-1 text-sm text-secondary">{s.v}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader eyebrow="What we believe" title={<>Small <span className="text-gradient">principles</span>, big impact</>} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <Card className="p-6 h-full">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl grad-purple-pink text-white">
                  {v.icon}
                </div>
                <h3 className="mt-4 font-semibold">{v.title}</h3>
                <p className="mt-1 text-sm leading-6 text-secondary">{v.body}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader eyebrow="Meet the team" title={<>The <span className="text-gradient">humans</span> behind Nova</>} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <Card className="p-0 overflow-hidden">
                <GeneratedArt seed={i + 31} from={m.from} via={m.via} to={m.to} />
                <div className="p-4">
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-xs text-secondary">{m.role}</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20">
        <Card className="p-10 md:p-14 relative overflow-hidden text-center">
          <div className="absolute inset-0 grad-aurora opacity-70" />
          <div className="relative">
            <Users className="mx-auto text-[#EC4899]" size={28} />
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight">
              We're hiring <span className="text-gradient">makers</span>.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-secondary">
              Designers, ML researchers, and infra magicians — come build with us.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/contact"><Button size="lg">Open roles</Button></Link>
            </div>
          </div>
        </Card>
      </section>
    </>
  );
}
