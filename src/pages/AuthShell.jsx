import { motion } from "framer-motion";
import { Sparkles, Quote } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import GeneratedArt from "@/components/ui/GeneratedArt";
import { MOCK_IMAGES } from "@/lib/mockData";

export default function AuthShell({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] grid md:grid-cols-2">
      {/* Left: form */}
      <div className="relative flex items-center justify-center px-4 sm:px-6 lg:px-12 py-12">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="purple" icon={<Sparkles size={12} />}>
              {eyebrow}
            </Badge>
            <h1 className="mt-4 font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight">
              {title}
            </h1>
            {subtitle && <p className="mt-2 text-secondary">{subtitle}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        </div>
      </div>

      {/* Right: visual */}
      <div className="relative hidden md:block overflow-hidden">
        <div className="absolute inset-0 grad-aurora" />
        <div className="absolute inset-0 grid-bg opacity-50" />

        <div className="relative h-full flex flex-col items-center justify-center p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="grid grid-cols-2 gap-4 max-w-md"
          >
            {MOCK_IMAGES.slice(0, 4).map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.55 }}
                className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
              >
                <GeneratedArt seed={i + 11} from={img.from} via={img.via} to={img.to} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-10 max-w-md"
          >
            <Card className="p-5 glass">
              <Quote className="text-[#EC4899]" size={18} />
              <p className="mt-3 text-sm leading-6 text-primary">
                "Nova replaced my whole visual workflow. What used to take a team of three now takes one prompt and a cup of coffee."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full overflow-hidden">
                  <GeneratedArt seed={77} from="#8B5CF6" via="#EC4899" to="#06B6D4" />
                </div>
                <div className="text-sm">
                  <div className="font-medium">Riley Okafor</div>
                  <div className="text-xs text-secondary">Creative Director, Halocraft</div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
