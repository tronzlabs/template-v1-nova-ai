import AuthShell from "./AuthShell";
import { Link } from "react-router-dom";
import { Mail, Lock, ArrowRight, User } from "lucide-react";
import Button from "@/components/ui/Button";
import { Input, FieldLabel } from "@/components/ui/Input";
import { SocialAuth } from "./Login";

export default function Signup() {
  return (
    <AuthShell
      eyebrow="Get started"
      title={<>Create your <span className="text-gradient">Nova</span> account</>}
      subtitle="Free forever plan · no credit card required."
    >
      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div>
          <FieldLabel>Full name</FieldLabel>
          <Input placeholder="Alex Rivera" leftIcon={<User size={14} />} required />
        </div>
        <div>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="you@company.com" leftIcon={<Mail size={14} />} required />
        </div>
        <div>
          <FieldLabel hint="Min 8 characters">Password</FieldLabel>
          <Input type="password" placeholder="••••••••" leftIcon={<Lock size={14} />} required />
        </div>
        <label className="flex items-start gap-2 text-xs text-secondary">
          <input type="checkbox" className="mt-0.5 h-3.5 w-3.5 accent-[#8B5CF6]" />
          <span>
            I agree to the{" "}
            <Link to="/terms" className="text-[#8B5CF6] hover:underline">Terms</Link> and{" "}
            <Link to="/privacy" className="text-[#8B5CF6] hover:underline">Privacy Policy</Link>.
          </span>
        </label>
        <Button type="submit" size="lg" className="w-full" iconRight={<ArrowRight size={16} />}>
          Create account
        </Button>
      </form>

      <SocialAuth />

      <p className="mt-6 text-center text-sm text-secondary">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-[#8B5CF6] hover:underline">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
