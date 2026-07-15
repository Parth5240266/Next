import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ResetPasswordPage() {
  return (
    <AuthCard title="Set new password" subtitle="Choose a strong password for your account">
      <form className="space-y-4">
        <Input label="New password" type="password" placeholder="••••••••" required />
        <Input label="Confirm new password" type="password" placeholder="••••••••" required />
        <Button type="submit" className="w-full">
          Update password
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-editorial-muted">
        <Link href="/login" className="text-editorial-accent hover:underline font-medium">
          Back to sign in
        </Link>
      </p>
    </AuthCard>
  );
}
