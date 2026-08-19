import Link from "next/link";
import { courses, mentors, projects } from "@/lib/data";
import { listLiveJobs, requireOnboarded } from "@/lib/account";

export default async function BuscarPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  await requireOnboarded();
  const term = q.trim().toLowerCase();
  const live = await listLiveJobs();

  if (!term) {
    return (
      <div>
        <h1 className="text-2xl font-semibold">Buscar</h1>
        <p className="mt-2 text-sm text-muted">Escribe una skill, vacante, ruta o mentora.</p>
      </div>
    );
  }

  const courseHits = courses.filter((c) => `${c.title} ${c.area} ${c.summary}`.toLowerCase().includes(term));
  const jobHits = live.filter((j) => `${j.title} ${j.company} ${j.skills.join(" ")}`.toLowerCase().includes(term));
  const projectHits = projects.filter((p) => `${p.title} ${p.summary} ${p.skills.join(" ")}`.toLowerCase().includes(term));
  const mentorHits = mentors.filter((m) => `${m.name} ${m.focus} ${m.area}`.toLowerCase().includes(term));

  return (
    <div>
      <h1 className="text-2xl font-semibold">Resultados para “{q}”</h1>
      <section className="mt-6">
        <h2 className="text-sm font-semibold text-muted">Rutas</h2>
        <div className="mt-2 space-y-2">
          {courseHits.map((c) => (
            <Link key={c.slug} href={`/dashboard/aprender/${c.slug}`} className="block rounded-xl bg-white px-4 py-3">
              {c.title}
            </Link>
          ))}
          {courseHits.length === 0 ? <p className="text-sm text-muted">Sin rutas.</p> : null}
        </div>
      </section>
      <section className="mt-6">
        <h2 className="text-sm font-semibold text-muted">Vacantes</h2>
        <div className="mt-2 space-y-2">
          {jobHits.map((j) => (
            <Link key={j.id} href={`/empleos/${j.id}`} className="block rounded-xl bg-white px-4 py-3">
              {j.title} · {j.company}
            </Link>
          ))}
          {jobHits.length === 0 ? <p className="text-sm text-muted">Sin vacantes.</p> : null}
        </div>
      </section>
      <section className="mt-6">
        <h2 className="text-sm font-semibold text-muted">Proyectos</h2>
        <div className="mt-2 space-y-2">
          {projectHits.map((p) => (
            <Link key={p.slug} href="/dashboard/proyectos" className="block rounded-xl bg-white px-4 py-3">
              {p.title}
            </Link>
          ))}
          {projectHits.length === 0 ? <p className="text-sm text-muted">Sin proyectos.</p> : null}
        </div>
      </section>
      <section className="mt-6">
        <h2 className="text-sm font-semibold text-muted">Mentoras</h2>
        <div className="mt-2 space-y-2">
          {mentorHits.map((m) => (
            <Link key={m.slug} href="/dashboard/mentorias" className="block rounded-xl bg-white px-4 py-3">
              {m.name} · {m.focus}
            </Link>
          ))}
          {mentorHits.length === 0 ? <p className="text-sm text-muted">Sin mentoras.</p> : null}
        </div>
      </section>
    </div>
  );
}
