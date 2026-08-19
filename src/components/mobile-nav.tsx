"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/nav";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        className="rounded-full p-2 text-white"
        aria-expanded={open}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open ? (
        <div className="absolute left-0 right-0 top-full border-b border-white/10 bg-[#07040f] px-5 py-4">
          <nav className="grid gap-3 text-sm text-white">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link href="/diagnostico" onClick={() => setOpen(false)}>
              Diagnóstico
            </Link>
            <Link href="/sign-in" onClick={() => setOpen(false)}>
              Iniciar sesión
            </Link>
            <Link href="/sign-up" onClick={() => setOpen(false)}>
              Únete
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
