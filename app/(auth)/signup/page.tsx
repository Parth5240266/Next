import Link from "next/link";
import { AuthCard, OAuthButtons } from "@/components/auth/auth-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  return (
    <AuthCard title="Create your account" subtitle="Join the Inkwell community">
      <OAuthButtons />
      <form className="space-y-4">
        <Input label="Full name" type="text" placeholder="Jane Doe" required />
        <Input label="Email" type="email" placeholder="you@example.com" required />
        <Input label="Password" type="password" placeholder="••••••••" required />
        <Input label="Confirm password" type="password" placeholder="••••••••" required />
        <Button type="submit" className="w-full">
          Create account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-editorial-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-editorial-accent hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}
