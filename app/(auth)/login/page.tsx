import Link from "next/link";
import { AuthCard, OAuthButtons } from "@/components/auth/auth-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <AuthCard title="Welcome back" subtitle="Sign in to your Inkwell account">
      <OAuthButtons />
      <form className="space-y-4">
        <Input label="Email" type="email" placeholder="you@example.com" required />
        <div>
          <Input label="Password" type="password" placeholder="••••••••" required />
          <div className="mt-1.5 text-right">
            <Link
              href="/forgot-password"
              className="text-xs text-editorial-accent hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>
        <Button type="submit" className="w-full">
          Sign in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-editorial-muted">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-editorial-accent hover:underline font-medium">
          Sign up
        </Link>
      </p>
    </AuthCard>
  );
}
