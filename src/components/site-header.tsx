import Link from "next/link";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { navLinks } from "@/lib/nav";

export async function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07040f]/70 backdrop-blur-xl">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <Logo light />
        <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative py-1 transition hover:text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-brand after:to-cyan-300 after:transition after:content-[''] hover:after:scale-x-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="hidden font-mono text-[0.72rem] uppercase tracking-[0.16em] text-white/70 hover:text-white sm:inline">
                Iniciar sesión
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="btn-shine rounded-full bg-brand px-4 py-2 text-sm font-medium text-white shadow-[0_8px_24px_rgba(109,40,255,0.45)] hover:bg-violet-500">
                Únete
              </button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <Link href="/dashboard" className="hidden text-sm text-white/80 hover:text-white sm:inline">
              Dashboard
            </Link>
            <UserButton />
          </Show>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
