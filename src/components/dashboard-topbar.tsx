import { Search } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { NotificationBell } from "./notification-bell";
import type { NotificationItem } from "@/lib/types";

export function DashboardTopbar({
  name,
  notifications,
}: {
  name: string;
  notifications: NotificationItem[];
}) {
  const first = name.split(" ")[0] || "Tú";
  return (
    <header className="flex items-center gap-3 border-b border-white/60 bg-white/70 px-4 py-3 backdrop-blur-xl md:px-8">
      <form action="/dashboard/buscar" className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          name="q"
          placeholder="Buscar rutas, vacantes, skills..."
          className="w-full rounded-full bg-[#f4f2fb] py-2.5 pl-10 pr-4 text-sm outline-none ring-brand/20 transition focus:ring-2"
        />
      </form>
      <NotificationBell items={notifications} />
      <div className="flex items-center gap-2">
        <UserButton />
        <span className="hidden text-sm font-medium sm:inline">{first}</span>
      </div>
    </header>
  );
}
