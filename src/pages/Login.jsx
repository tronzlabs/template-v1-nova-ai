import AuthShell from "./AuthShell";
import { Link } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { IconGithub } from "@/components/ui/BrandIcons";
import Button from "@/components/ui/Button";
import { Input, FieldLabel } from "@/components/ui/Input";

export default function Login() {
  return (
    <AuthShell
      eyebrow="Welcome back"
      title={<>Log in to <span className="text-gradient">Nova</span></>}
      subtitle="Pick up right where you left off."
    >
      <form
        onSubmit={(e) => e.preventDefault()}
        className="space-y-4"
      >
        <div>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="you@company.com" leftIcon={<Mail size={14} />} required />
        </div>
        <div>
          <FieldLabel hint={<Link to="/login" className="hover:text-[#8B5CF6] transition-colors">Forgot password?</Link>}>
            Password
          </FieldLabel>
          <Input type="password" placeholder="••••••••" leftIcon={<Lock size={14} />} required />
        </div>
        <label className="flex items-center gap-2 text-xs text-secondary">
          <input type="checkbox" className="h-3.5 w-3.5 accent-[#8B5CF6]" /> Remember me on this device
        </label>
        <Button type="submit" size="lg" className="w-full" iconRight={<ArrowRight size={16} />}>
          Log in
        </Button>
      </form>

      <SocialAuth />

      <p className="mt-6 text-center text-sm text-secondary">
        Don't have an account?{" "}
        <Link to="/signup" className="font-medium text-[#8B5CF6] hover:underline">
          Create one
        </Link>
      </p>
    </AuthShell>
  );
}

export function SocialAuth() {
  return (
    <>
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-[var(--border)]" />
        <span className="text-xs uppercase tracking-wider text-secondary">or</span>
        <div className="h-px flex-1 bg-[var(--border)]" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="secondary" size="md" iconLeft={<IconGithub size={14} />}>
          GitHub
        </Button>
        <Button variant="secondary" size="md" iconLeft={<GoogleIcon />}>
          Google
        </Button>
      </div>
    </>
  );
}

function GoogleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M23 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.16a5.28 5.28 0 0 1-2.29 3.46v2.88h3.71A11.2 11.2 0 0 0 23 12.27z" fill="#4285F4"/>
      <path d="M12 23c3.08 0 5.67-1.02 7.56-2.77l-3.71-2.88c-1.03.68-2.34 1.08-3.85 1.08-2.96 0-5.46-1.99-6.36-4.67H1.8v2.96A11 11 0 0 0 12 23z" fill="#34A853"/>
      <path d="M5.64 13.76A6.6 6.6 0 0 1 5.3 12c0-.61.12-1.21.33-1.76V7.29H1.8A11 11 0 0 0 1 12c0 1.77.42 3.44 1.17 4.71l3.47-2.95z" fill="#FBBC05"/>
      <path d="M12 5.53c1.67 0 3.17.58 4.36 1.71l3.26-3.25A11 11 0 0 0 12 1 11 11 0 0 0 1.8 7.29l3.84 2.95C6.54 7.51 9.04 5.53 12 5.53z" fill="#EA4335"/>
    </svg>
  );
}
