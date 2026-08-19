import Link from "next/link";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#07040f] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light stacked />
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">
            El puente entre el potencial femenino y la oportunidad tecnológica.
            Nace en Manta. Escala en Latinoamérica.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-violet-300">Plataforma</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/para-mujeres">Para mujeres</Link>
            </li>
            <li>
              <Link href="/para-empresas">Para empresas</Link>
            </li>
            <li>
              <Link href="/programas">Programas</Link>
            </li>
            <li>
              <Link href="/empleos">Bolsa de empleo</Link>
            </li>
            <li>
              <Link href="/mentoras">Mentoras</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-violet-300">HERORA</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/nosotros">Misión y visión</Link>
            </li>
            <li>
              <Link href="/impacto">Impacto</Link>
            </li>
            <li>
              <Link href="/sign-up">Inscribirse</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} HERORA TECH · Manta, Ecuador
      </div>
    </footer>
  );
}
