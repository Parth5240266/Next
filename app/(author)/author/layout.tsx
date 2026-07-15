import { DashboardSidebar, authorNavItems } from "@/components/layout/dashboard-sidebar";

export default function AuthorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-dash-bg">
      <DashboardSidebar items={authorNavItems} title="Author" accentColor="emerald" />
      <main className="lg:ml-64 p-6 lg:p-8">{children}</main>
    </div>
  );
}
