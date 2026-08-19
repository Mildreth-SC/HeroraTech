import type { ReactNode } from "react";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardTopbar } from "@/components/dashboard-topbar";
import { requireOnboarded } from "@/lib/account";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { account } = await requireOnboarded();

  return (
    <div className="flex min-h-screen flex-col dash-grid md:flex-row">
      <DashboardSidebar role={account.role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar name={account.displayName} notifications={account.notifications} />
        <div className="min-w-0 flex-1 p-4 md:p-8">{children}</div>
      </div>
    </div>
  );
}
