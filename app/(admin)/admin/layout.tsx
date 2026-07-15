import { DashboardSidebar, adminNavItems } from "@/components/layout/dashboard-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-dash-bg">
      <DashboardSidebar items={adminNavItems} title="Admin" accentColor="indigo" />
      <main className="lg:ml-64 p-6 lg:p-8">{children}</main>
    </div>
  );
}
