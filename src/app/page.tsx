import Image from "next/image";
import {
  BookOpen,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Lock,
  Rocket,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import { CountUp, PartnerMarquee } from "@/components/motion";
import { ButtonLink, Container } from "@/components/ui";

const partners = ["Google", "Microsoft", "AWS", "Globant", "HP", "Accenture", "Meta", "IBM"];

const steps = [
  {
    icon: BookOpen,
    k: "01",
    t: "Aprende",
    d: "Cursos y rutas en programación, datos, IA y ciberseguridad.",
  },
  {
    icon: Code2,
    k: "02",
    t: "Construye",
    d: "Proyectos reales con empresas, ONGs y universidades.",
  },
  {
    icon: GraduationCap,
    k: "03",
    t: "Demuestra",
    d: "Portafolio, certificaciones verificadas y HERORA Score.",
  },
  {
    icon: Users,
    k: "04",
    t: "Conecta",
    d: "Mentoras, matching y una red que no depende del azar.",
  },
  {
    icon: Rocket,
    k: "05",
    t: "Crece",
    d: "Pasantías, junior jobs y el primer empleo en tecnología.",
  },
];

const areas = [
  { icon: Code2, t: "Desarrollo de software", d: "Frontend, backend y productos reales.", tag: "build" },
  { icon: Cpu, t: "IA & Machine Learning", d: "Modelos aplicados a problemas de negocio.", tag: "ai" },
  { icon: Database, t: "Data Science", d: "SQL, Python, Power BI y decisiones con datos.", tag: "data" },
  { icon: Shield, t: "Ciberseguridad", d: "Fundamentos, SOC y protección de sistemas.", tag: "sec" },
  { icon: Lock, t: "STEM", d: "Pensamiento técnico para liderar en tecnología.", tag: "stem" },
  { icon: Cloud, t: "Cloud Computing", d: "AWS y despliegue de lo que construyes.", tag: "cloud" },
];

const offers = [
  {
    icon: BookOpen,
    t: "Cursos con destino laboral",
    d: "Rutas cortas. Cada módulo deja un entregable que puedes mostrar.",
  },
  {
    icon: Code2,
    t: "Proyectos con empresas",
    d: "No es un tutorial: hay problema, partner y fecha de entrega.",
  },
  {
    icon: Briefcase,
    t: "Bolsa de empleo",
    d: "Vacantes junior y pasantías con match por skills, no por contactos.",
  },
  {
    icon: Users,
    t: "Mentoras",
    d: "Profesionales que ya contrataron o fueron contratadas. Feedback concreto.",
  },
];

const chips = [
  { t: "Python", x: "-18%", y: "12%" },
  { t: "SQL", x: "86%", y: "8%" },
  { t: "React", x: "-22%", y: "62%" },
  { t: "Power BI", x: "82%", y: "70%" },
];

export default function HomePage() {
  return (
    <div className="bg-[#07040f] text-white">
      <section className="hero-grid relative overflow-hidden">
        <Container className="relative grid items-center gap-12 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
          <div>
            <p className="animate-fade-up glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-cyan-200/90">
              <span className="animate-live h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Sistema activo · Cohorte 01
            </p>
            <h1 className="animate-fade-up delay-1 font-display mt-6 max-w-xl text-4xl font-semibold leading-[1.06] tracking-tight md:text-6xl lg:text-7xl">
              <span className="text-glow">She Learns.</span>
              <br />
              She Builds.
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                She Leads.
              </span>
            </h1>
            <p className="animate-fade-up delay-2 mt-6 max-w-md text-base leading-7 text-white/70 md:text-lg">
              Impulsamos a mujeres en tecnología con formación, proyectos y
              oportunidades reales.
            </p>
            <div className="animate-fade-up delay-3 mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/sign-up">Quiero desarrollarme</ButtonLink>
              <ButtonLink href="/para-empresas" variant="light">
                Soy empresa
              </ButtonLink>
            </div>
            <div className="animate-fade-up delay-4 mt-8 flex flex-wrap gap-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/40">
              <span>Learn → Build → Lead</span>
              <span className="hidden sm:inline">LatAm · Manta</span>
            </div>
          </div>

          <div className="relative mx-auto h-[320px] w-[320px] md:h-[420px] md:w-[420px]">
            <div className="animate-pulse-glow absolute inset-8 rounded-full bg-brand/50 blur-3xl" />
            <div className="animate-spin-slow pointer-events-none absolute inset-0 rounded-full border border-dashed border-violet-400/35" />
            <div className="animate-spin-slower pointer-events-none absolute inset-6 rounded-full border border-cyan-300/20" />
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 420 420" aria-hidden>
              <circle
                cx="210"
                cy="210"
                r="198"
                fill="none"
                stroke="url(#orbit)"
                strokeWidth="1.2"
                strokeDasharray="6 10"
                className="animate-spin-slow origin-center"
              />
              <defs>
                <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6d28ff" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#6d28ff" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
            <div className="animate-float absolute inset-[14%] overflow-hidden rounded-full border border-white/20 shadow-[0_0_60px_rgba(109,40,255,0.35)]">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
                alt="Mujer trabajando en tecnología"
                fill
                className="object-cover"
                sizes="400px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07040f]/50 via-transparent to-violet-500/10" />
            </div>
            {chips.map((c) => (
              <span
                key={c.t}
                className="glass animate-float absolute rounded-full px-3 py-1 font-mono text-[0.65rem] text-violet-100"
                style={{ left: c.x, top: c.y, animationDelay: `${c.t.length * 80}ms` }}
              >
                {c.t}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <PartnerMarquee items={partners} />

      <section id="como-funciona" className="relative py-20">
        <Container>
          <p className="text-center font-mono text-[0.7rem] uppercase tracking-[0.28em] text-cyan-300/80">
            Protocolo
          </p>
          <h2 className="font-display mt-2 text-center text-3xl font-semibold md:text-4xl">
            ¿Cómo funciona HERORA?
          </h2>
          <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="pointer-events-none absolute top-7 right-[8%] left-[8%] hidden h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent lg:block" />
            {steps.map((item) => (
              <div key={item.t} className="card-tech group relative text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5 text-violet-200 shadow-[0_0_24px_rgba(109,40,255,0.15)] transition group-hover:border-cyan-300/40 group-hover:text-cyan-200">
                  <item.icon className="h-6 w-6" />
                </span>
                <p className="mt-3 font-mono text-[0.62rem] text-white/35">{item.k}</p>
                <p className="mt-1 font-display text-lg font-semibold">{item.t}</p>
                <p className="mt-2 text-sm leading-6 text-white/55">{item.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <h2 className="font-display text-center text-3xl font-semibold">Áreas de formación</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <a
                key={a.t}
                href="/programas"
                className="card-tech group relative overflow-hidden rounded-2xl border border-white/10 bg-white p-6 text-ink"
              >
                <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand/10 blur-2xl transition group-hover:bg-cyan-400/20" />
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-100 text-brand transition group-hover:bg-brand group-hover:text-white">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">/{a.tag}</span>
                </div>
                <p className="mt-4 font-display text-lg font-semibold">{a.t}</p>
                <p className="mt-1 text-sm text-muted">{a.d}</p>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {offers.map((o) => (
              <div
                key={o.t}
                className="card-tech rounded-2xl border border-brand/25 bg-gradient-to-br from-[#1a0b33] to-[#0d0718] p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/20 text-violet-200">
                  <o.icon className="h-5 w-5" />
                </span>
                <p className="font-display mt-4 font-semibold">{o.t}</p>
                <p className="mt-2 text-sm leading-6 text-white/60">{o.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="impacto" className="relative overflow-hidden border-y border-white/10 bg-[#0b0618] py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(109,40,255,0.18),transparent_60%)]" />
        <Container className="relative grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-semibold md:text-4xl">
              <CountUp value={1250} suffix="+" />
            </p>
            <p className="mt-1 text-sm text-white/55">Mujeres capacitadas</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold md:text-4xl">
              <CountUp value={320} suffix="+" />
            </p>
            <p className="mt-1 text-sm text-white/55">Proyectos realizados</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold md:text-4xl">
              <CountUp value={75} suffix="+" />
            </p>
            <p className="mt-1 text-sm text-white/55">Empresas aliadas</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold md:text-4xl">
              <CountUp value={92} suffix="%" />
            </p>
            <p className="mt-1 text-sm text-white/55">Crecimiento profesional</p>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-violet-600 via-brand to-fuchsia-600 px-8 py-12 text-center shadow-[0_24px_80px_rgba(109,40,255,0.45)] md:px-16">
            <Sparkles className="mx-auto mb-4 h-6 w-6 text-white/80" />
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              Únete a HERORA y construye el futuro que mereces
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Formación, proyectos reales y una red que te acerca al empleo.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-brand transition hover:bg-violet-50"
              >
                Quiero desarrollarme
              </a>
              <ButtonLink href="/para-empresas" variant="light">
                Soy empresa
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
