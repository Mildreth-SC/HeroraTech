"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell } from "lucide-react";
import { markNotificationsRead } from "@/app/actions";
import type { NotificationItem } from "@/lib/types";

export function NotificationBell({ items }: { items: NotificationItem[] }) {
  const [open, setOpen] = useState(false);
  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Notificaciones"
        className="relative rounded-full p-2 text-muted transition hover:bg-[#f4f2fb]"
        onClick={async () => {
          setOpen((v) => !v);
          if (!open && unread) await markNotificationsRead();
        }}
      >
        <Bell className="h-5 w-5" />
        {unread > 0 ? (
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-pink-500" />
        ) : null}
      </button>
      {open ? (
        <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-xl">
          <p className="border-b border-violet-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Actividad
          </p>
          <div className="max-h-80 overflow-auto">
            {items.length === 0 ? (
              <p className="px-4 py-6 text-sm text-muted">Aún no hay avisos. Postula, pide mentoría o avanza un módulo.</p>
            ) : (
              items.slice(0, 12).map((n) => (
                <Link
                  key={n.id}
                  href={n.href}
                  className="block border-b border-violet-50 px-4 py-3 hover:bg-[#f8f6ff]"
                  onClick={() => setOpen(false)}
                >
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{n.body}</p>
                </Link>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
