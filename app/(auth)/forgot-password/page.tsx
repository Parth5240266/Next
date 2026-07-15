import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset your password"
      subtitle="We'll send you a link to reset your password"
    >
      <form className="space-y-4">
        <Input label="Email" type="email" placeholder="you@example.com" required />
        <Button type="submit" className="w-full">
          Send reset link
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-editorial-muted">
        Remember your password?{" "}
        <Link href="/login" className="text-editorial-accent hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}
