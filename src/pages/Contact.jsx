import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, MapPin, Send, CheckCircle2, Sparkles } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Input, Textarea, FieldLabel } from "@/components/ui/Input";
import GradientOrbs from "@/components/ui/GradientOrbs";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
    }, 3500);
  };

  return (
    <section className="relative overflow-hidden">
      <GradientOrbs variant="header" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <Badge variant="purple" icon={<Sparkles size={12} />}>Contact</Badge>
          <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl tracking-tight">
            Let's <span className="text-gradient">talk</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-secondary">
            Sales, support or just to say hi — we read every message.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <ContactCard
              icon={<Mail size={16} />}
              gradient="grad-purple-pink"
              title="Email"
              value="hey@nova.studio"
              hint="We respond within 24 hours."
            />
            <ContactCard
              icon={<MessageCircle size={16} />}
              gradient="grad-blue-cyan"
              title="Live chat"
              value="Chat with the Nova team"
              hint="Mon–Fri · 9am – 6pm PT"
            />
            <ContactCard
              icon={<MapPin size={16} />}
              gradient="grad-purple-cyan"
              title="HQ"
              value="San Francisco · Remote-first"
              hint="Say hi if you're in town."
            />
          </div>

          <Card className="p-8 relative overflow-hidden">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <FieldLabel>Name</FieldLabel>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Rivera"
                    required
                  />
                </div>
                <div>
                  <FieldLabel>Email</FieldLabel>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    required
                  />
                </div>
              </div>
              <div>
                <FieldLabel hint={`${form.message.length}/800`}>Message</FieldLabel>
                <Textarea
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value.slice(0, 800) })}
                  placeholder="Tell us what's on your mind…"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <p className="text-xs text-secondary max-w-xs">
                  By sending, you agree to our Privacy Policy. We never share your info.
                </p>
                <Button type="submit" size="lg" iconRight={<Send size={14} />}>
                  Send message
                </Button>
              </div>
            </form>

            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-surface/95 backdrop-blur flex flex-col items-center justify-center text-center p-8"
                >
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="inline-flex h-14 w-14 items-center justify-center rounded-full grad-purple-pink text-white"
                  >
                    <CheckCircle2 size={22} />
                  </motion.div>
                  <h3 className="mt-4 font-display text-xl font-semibold">Message sent</h3>
                  <p className="mt-1 text-sm text-secondary max-w-sm">
                    Thanks — we'll get back to you within a day or so.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon, gradient, title, value, hint }) {
  return (
    <Card className="p-5 flex items-start gap-4">
      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-white ${gradient}`}>
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-secondary">{title}</div>
        <div className="mt-0.5 font-medium">{value}</div>
        <div className="mt-0.5 text-xs text-secondary">{hint}</div>
      </div>
    </Card>
  );
}
