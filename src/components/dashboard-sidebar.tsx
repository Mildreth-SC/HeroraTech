"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@clerk/nextjs";
import {
  Award,
  BookOpen,
  Briefcase,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Route,
  Settings,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo } from "./logo";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
  id?: string;
};

const talentNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/aprender", label: "Mi ruta", icon: Route },
  { href: "/dashboard/aprender", label: "Cursos", icon: BookOpen, id: "cursos" },
  { href: "/dashboard/proyectos", label: "Proyectos", icon: FolderKanban },
  { href: "/dashboard/empleos", label: "Empleos", icon: Briefcase },
  { href: "/dashboard/mentorias", label: "Mentoras", icon: Users },
  { href: "/dashboard/match", label: "Match", icon: Sparkles },
  { href: "/dashboard/comunidad", label: "Comunidad", icon: MessageCircle },
  { href: "/dashboard/perfil", label: "Perfil", icon: UserRound },
  { href: "/dashboard/certificaciones", label: "Certificaciones", icon: Award },
  { href: "/dashboard/configuracion", label: "Configuración", icon: Settings },
];

const companyNav: NavItem[] = [
  { href: "/dashboard/empresa", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/empresa", label: "Talento", icon: Users, id: "talento" },
  { href: "/dashboard/empleos", label: "Vacantes", icon: Briefcase },
  { href: "/dashboard/perfil", label: "Empresa", icon: UserRound },
];

export function DashboardSidebar({ role }: { role: "talent" | "company" }) {
  const path = usePathname();
  const items = role === "company" ? companyNav : talentNav;

  return (
    <aside className="relative flex w-full shrink-0 flex-col overflow-hidden bg-[#0b0614] text-white md:min-h-screen md:w-60">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(109,40,255,0.22),transparent_55%)]" />
      <div className="relative px-5 py-5">
        <Logo compact light />
      </div>
      <nav className="relative flex-1 space-y-0.5 px-3 pb-6">
        {items.map((item) => {
          const active = item.exact ? path === item.href : path === item.href || path.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.id ?? item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active && !item.id
                  ? "bg-gradient-to-r from-brand to-violet-500 text-white shadow-[0_8px_24px_rgba(109,40,255,0.35)]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className={`h-4 w-4 ${active && !item.id ? "text-white" : "text-violet-300"}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="relative z-10 border-t border-white/10 p-4">
        <SignOutButton>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-white/60 hover:bg-white/5 hover:text-white">
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </button>
        </SignOutButton>
      </div>
    </aside>
  );
}
