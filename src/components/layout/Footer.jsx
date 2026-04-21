import { Link } from "react-router-dom";
import { IconGithub, IconTwitter, IconInstagram, IconYoutube } from "@/components/ui/BrandIcons";
import Logo from "./Logo";
import tronzlabsLogo from "../../assets/tronzlabs-logo.png";

const columns = [
  {
    heading: "Product",
    links: [
      { label: "Generate", to: "/generate" },
      { label: "Dashboard", to: "/dashboard" },
      { label: "Features", to: "/features" },
      { label: "Pricing", to: "/pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Careers", to: "/about" },
      { label: "Changelog", to: "/features" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
      { label: "Security", to: "/privacy" },
      { label: "Cookies", to: "/privacy" },
    ],
  },
];

const socials = [
  { icon: <IconTwitter size={14} />, href: "#" },
  { icon: <IconGithub size={14} />, href: "#" },
  { icon: <IconInstagram size={14} />, href: "#" },
  { icon: <IconYoutube size={14} />, href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-[var(--border)] bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-4 text-sm leading-6 text-secondary max-w-xs">
              Nova is the AI studio for creators. Turn words into stunning images
              and videos in seconds.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-surface text-secondary hover:text-primary hover:border-[color:var(--color-brand-purple)]/60 transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <div className="text-xs font-semibold uppercase tracking-wider text-secondary">
                {col.heading}
              </div>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-primary/90 hover:text-[color:var(--color-brand-purple)] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row items-start sm:items-center justify-between border-t border-[var(--border)] pt-6">
          <div className="text-xs text-secondary">
            © {new Date().getFullYear()} Nova Studio. All rights reserved.
          </div>
          <div className="text-xs text-secondary inline-flex items-center gap-2">
            <span>Built by</span>
            <a href="https://www.tronzlabs.com" target="_blank" rel="noreferrer" className="font-medium">
              <span className="text-black">Tron</span>
              <span className="text-red-500 underline underline-offset-2">z</span>
              <span className="text-gray-400">labs</span>
            </a>
            <img src={tronzlabsLogo} alt="Tronzlabs logo" className="h-4 w-4 object-contain" />
          </div>
        </div>
      </div>
    </footer>
  );
}
