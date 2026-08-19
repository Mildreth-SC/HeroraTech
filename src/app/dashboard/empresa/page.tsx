import Link from "next/link";
import { redirect } from "next/navigation";
import { publishJob } from "@/app/actions";
import { listRegisteredTalent, requireOnboarded } from "@/lib/account";
import { SKILL_OPTIONS } from "@/lib/types";
import { Pill } from "@/components/ui";
import { matchScore } from "@/lib/match";

export default async function EmpresaDashboardPage() {
  const { account } = await requireOnboarded();
  if (account.role !== "company") {
    redirect("/dashboard");
  }
  const talent = await listRegisteredTalent();
  const looking = account.lookingFor?.length ? account.lookingFor : account.skills;

  return (
    <div>
      <h1 className="font-display text-3xl">HERORA for Business</h1>
      <p className="mt-2 text-muted">
        Talento registrado de verdad. Publica una vacante y queda en la bolsa de empleo.
      </p>

      <section className="mt-8">
        <h2 className="font-display text-xl">Talento recomendado</h2>
        {talent.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            Aún no hay perfiles públicos. Cuando una mujer complete onboarding, aparecerá aquí.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {talent.map((t) => (
              <Link
                key={t.slug}
                href={`/talento/${t.slug}`}
                className="flex items-center justify-between rounded-2xl bg-white p-4"
              >
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-muted">{t.skills.slice(0, 4).join(" · ") || t.city}</p>
                </div>
                <Pill>{matchScore(t.skills, looking)}% match</Pill>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mt-10 rounded-3xl bg-white p-6">
        <h2 className="font-display text-xl">Publicar vacante</h2>
        <form action={publishJob} className="mt-4 grid gap-4">
          <label className="grid gap-1 text-sm">
            Título
            <input required name="title" className="rounded-xl border border-ink/15 px-3 py-2" />
          </label>
          <label className="grid gap-1 text-sm">
            Ciudad
            <input name="city" defaultValue={account.city} className="rounded-xl border border-ink/15 px-3 py-2" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">
              Modalidad
              <select name="modality" className="rounded-xl border border-ink/15 px-3 py-2">
                <option>Híbrido</option>
                <option>Remoto</option>
                <option>Presencial</option>
              </select>
            </label>
            <label className="grid gap-1 text-sm">
              Tipo
              <select name="type" className="rounded-xl border border-ink/15 px-3 py-2">
                <option>Junior</option>
                <option>Pasantía</option>
                <option>Freelance</option>
                <option>Proyecto</option>
              </select>
            </label>
          </div>
          <fieldset>
            <legend className="text-sm">Skills requeridas</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {SKILL_OPTIONS.map((s) => (
                <label key={s} className="flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-xs">
                  <input type="checkbox" name="skills" value={s} />
                  {s}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="grid gap-1 text-sm">
            Descripción
            <textarea required name="description" rows={4} className="rounded-xl border border-ink/15 px-3 py-2" />
          </label>
          <button className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white">
            Publicar en HERORA Jobs
          </button>
        </form>
      </section>

      {account.jobs.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-xl">Tus vacantes y postulantes</h2>
          <div className="mt-4 space-y-4">
            {account.jobs.map((j) => {
              const people = talent.filter((t) => j.applicants.includes(t.slug));
              return (
                <article key={j.id} className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link href={`/empleos/${j.id}`} className="font-medium hover:text-brand">
                      {j.title}
                    </Link>
                    <span className="text-sm text-brand">{j.applicants.length} postulaciones</span>
                  </div>
                  {people.length ? (
                    <ul className="mt-3 space-y-2 text-sm">
                      {people.map((t) => (
                        <li key={t.slug}>
                          <Link href={`/talento/${t.slug}`} className="text-brand">
                            {t.name}
                          </Link>
                          <span className="text-muted"> · {t.skills.slice(0, 4).join(", ") || t.city}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-muted">Aún no hay postulantes. Comparte el link de la vacante.</p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
