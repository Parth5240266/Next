import { DashboardSidebar, readerNavItems } from "@/components/layout/dashboard-sidebar";
import { PublicHeader } from "@/components/layout/public-header";
import { currentUser } from "@/lib/mock-data";

export default function ReaderDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-dash-bg">
      <PublicHeader
        role="reader"
        userName={currentUser.name}
        userAvatar={currentUser.avatar}
      />
      <div className="flex">
        <DashboardSidebar items={readerNavItems} title="Account" accentColor="emerald" />
        <main className="flex-1 lg:ml-64 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
