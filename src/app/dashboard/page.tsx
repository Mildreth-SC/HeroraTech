import Link from "next/link";
import { redirect } from "next/navigation";
import { Bookmark, CheckCircle2, Circle, Star } from "lucide-react";
import { Progress, ProgressRing } from "@/components/ui";
import { completeness, listLiveJobs, modulePercent, requireOnboarded } from "@/lib/account";
import { recommendedCourse } from "@/lib/curriculum";
import { courses, mentors, projects } from "@/lib/data";
import { matchScore, skillGaps } from "@/lib/match";
import { requestMentor } from "@/app/actions";

export default async function DashboardPage() {
  const { account } = await requireOnboarded();
  if (account.role === "company") redirect("/dashboard/empresa");

  const jobs = await listLiveJobs();
  const matches = jobs
    .map((job) => ({
      job,
      score: matchScore(account.skills, job.skills),
      gaps: skillGaps(account.skills, job.skills),
    }))
    .sort((a, b) => b.score - a.score);
  const top = matches[0];
  const score = completeness(account);
  const enrolled = Object.keys(account.enrolled);
  const courseSlug = enrolled[0] ?? recommendedCourse(account.area, account.goal);
  const course = courses.find((c) => c.slug === courseSlug) ?? courses[0];
  const pct = modulePercent(account, course.slug);
  const doneModules = account.enrolled[course.slug] ?? 0;
  const firstName = account.displayName.split(" ")[0] || "talentosa";

  const nextObjective =
    pct >= 100
      ? { title: `Proyecto final ${course.title}`, href: `/dashboard/proyectos` }
      : {
          title: course.modules[Math.min(doneModules, course.modules.length - 1)] ?? course.title,
          href: `/dashboard/aprender/${course.slug}`,
        };

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-brand">Node / dashboard</p>
        <h1 className="font-display mt-1 text-2xl font-semibold md:text-3xl">¡Hola, {firstName}! 👋</h1>
        <p className="mt-1 text-sm text-muted">Este es tu progreso en HERORA.</p>
      </div>

      <section className="grid gap-4 lg:grid-cols-3">
        <article className="card-tech rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-muted">Progreso general</p>
          <div className="mt-3 flex items-center justify-center">
            <ProgressRing value={score} />
          </div>
        </article>
        <article className="card-tech rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-muted">Próximo objetivo</p>
          <p className="mt-4 text-lg font-semibold">{nextObjective.title}</p>
          <p className="mt-1 text-sm text-muted">{course.title}</p>
          <Link href={nextObjective.href} className="mt-6 inline-block text-sm font-medium text-brand">
            Continuar →
          </Link>
        </article>
        <article className="card-tech rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-medium text-muted">
            Match más alto
            <span className="animate-live h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </p>
          {top ? (
            <>
              <p className="mt-4 text-3xl font-semibold text-emerald-500">{top.score}%</p>
              <p className="mt-1 font-medium">{top.job.title}</p>
              <p className="text-sm text-muted">{top.job.company}</p>
              <Link href={`/empleos/${top.job.id}`} className="mt-4 inline-block text-sm font-medium text-brand">
                Ver vacante →
              </Link>
            </>
          ) : (
            <p className="mt-4 text-sm text-muted">Aún no hay vacantes para comparar.</p>
          )}
        </article>
      </section>

      <section className="card-tech rounded-2xl border border-violet-100 bg-white p-5 shadow-sm md:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold">Mi ruta actual</h2>
          <span className="text-sm text-brand">{course.title}</span>
        </div>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {course.modules.slice(0, 5).map((mod, i) => {
            const complete = i < doneModules;
            const current = i === doneModules;
            return (
              <li key={mod} className="rounded-xl border border-violet-100 bg-[#f8f6ff] p-3">
                <p className="flex items-center gap-1.5 text-xs font-medium">
                  {complete ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Circle className={`h-4 w-4 ${current ? "text-brand" : "text-muted"}`} />
                  )}
                  {complete ? "Completado" : current ? "En progreso" : "Pendiente"}
                </p>
                <p className="mt-2 text-sm font-medium">{mod}</p>
                {current ? (
                  <div className="mt-2">
                    <Progress value={pct === 0 ? 12 : Math.max(12, pct % 100 || 75)} />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Cursos en progreso</h2>
          <div className="mt-4 space-y-4">
            {(enrolled.length ? enrolled : [course.slug]).map((slug) => {
              const c = courses.find((x) => x.slug === slug);
              const p = modulePercent(account, slug);
              return (
                <Link key={slug} href={`/dashboard/aprender/${slug}`} className="block">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{c?.title ?? slug}</span>
                    <span className="text-muted">{p}%</span>
                  </div>
                  <div className="mt-2">
                    <Progress value={p} />
                  </div>
                </Link>
              );
            })}
          </div>
        </article>
        <article className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="font-semibold">Oportunidades para ti</h2>
          <div className="mt-4 space-y-3">
            {matches.slice(0, 4).map(({ job, score: s }) => (
              <Link
                key={job.id}
                href={`/empleos/${job.id}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-violet-100 px-3 py-2.5"
              >
                <span>
                  <span className="block text-sm font-medium">{job.title}</span>
                  <span className="text-xs text-muted">{job.company}</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-emerald-500">{s}% Match</span>
                  <Bookmark className="h-4 w-4 text-muted" />
                </span>
              </Link>
            ))}
          </div>
        </article>
      </section>

      <section>
        <h2 className="font-semibold">Proyectos recientes</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => {
            const joined = account.joinedProjects.includes(p.slug);
            const status = joined ? "En progreso" : p.status === "Completado" ? "Completado" : p.status === "En curso" ? "En revisión" : "Abierto";
            const tone =
              status === "Completado"
                ? "bg-emerald-50 text-emerald-700"
                : status === "En revisión"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-violet-50 text-brand";
            return (
              <Link key={p.slug} href="/dashboard/proyectos" className="card-tech rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tone}`}>{status}</span>
                <p className="mt-3 font-semibold">{p.title}</p>
                <p className="mt-1 text-sm text-muted">{p.partner}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-semibold">Mentoras recomendadas</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mentors.slice(0, 3).map((m) => {
            const requested = account.mentorRequests.some((r) => r.mentorSlug === m.slug);
            return (
              <article key={m.slug} className="card-tech rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-sm font-semibold text-white">
                    {m.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div>
                    <p className="font-semibold">{m.name}</p>
                    <p className="text-xs text-muted">{m.title}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted">{m.focus}</p>
                <p className="mt-2 flex items-center gap-1 text-xs text-amber-500">
                  <Star className="h-3.5 w-3.5 fill-current" /> 4.9 · {m.years} años
                </p>
                {requested ? (
                  <p className="mt-4 text-sm text-brand">Solicitud enviada</p>
                ) : (
                  <form action={requestMentor.bind(null, m.slug, m.name)} className="mt-4">
                    <input
                      type="hidden"
                      name="message"
                      value={`Hola ${m.name}, estoy en ${account.area ?? "tecnología"} y quiero mentoría en ${m.focus}.`}
                    />
                    <button className="w-full rounded-full bg-brand px-4 py-2 text-sm font-medium text-white">
                      Solicitar mentoría
                    </button>
                  </form>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
