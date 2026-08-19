import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { courses } from "@/lib/data";

export default function ProgramasPage() {
  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>HERORA Learn</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">Formación con destino laboral</h1>
      <p className="mt-4 max-w-2xl text-muted leading-7">
        Elige un área, lee ya el módulo 1 (es contenido real, no un índice) y
        guarda el progreso cuando crees tu cuenta.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {courses.map((c) => (
          <article key={c.slug} className="rounded-3xl border border-ink/10 bg-white/70 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-orchid">{c.area}</p>
            <h2 className="mt-2 font-display text-2xl">{c.title}</h2>
            <p className="mt-2 text-sm text-muted">{c.weeks} semanas · {c.modules.length} módulos con práctica</p>
            <p className="mt-3 leading-6">{c.summary}</p>
            <p className="mt-3 text-sm text-muted">Empiezas leyendo el módulo 1 completo, sin cuenta.</p>
            <p className="mt-4 text-xs text-muted">Cohorte 01 · inscripción abierta</p>
            <div className="mt-5">
              <ButtonLink href={`/programas/${c.slug}`}>Ver ruta e inscribirme</ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
