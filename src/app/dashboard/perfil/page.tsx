import { MapPin, Pencil } from "lucide-react";
import { updateProfile } from "@/app/actions";
import { ProfileTabs } from "@/components/profile-tabs";
import { Pill } from "@/components/ui";
import { completeness, requireOnboarded } from "@/lib/account";
import { courses, projects } from "@/lib/data";
import { SKILL_OPTIONS } from "@/lib/types";

export default async function PerfilPage() {
  const { account } = await requireOnboarded();
  const score = completeness(account);
  const initials = account.displayName
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const enrolled = Object.keys(account.enrolled);
  const joined = projects.filter((p) => account.joinedProjects.includes(p.slug));

  const form = (
    <form id="editar" action={updateProfile} className="grid max-w-xl gap-4">
      <label className="grid gap-1 text-sm">
        Nombre
        <input name="name" defaultValue={account.displayName} className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Ciudad
        <input name="city" defaultValue={account.city} className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Bio
        <textarea name="bio" defaultValue={account.bio} rows={3} className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
      </label>
      <fieldset>
        <legend className="text-sm">Skills</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {SKILL_OPTIONS.map((s) => (
            <label key={s} className="flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-xs">
              <input type="checkbox" name="skills" value={s} defaultChecked={account.skills.includes(s)} />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="grid gap-1 text-sm">
        GitHub
        <input name="github" defaultValue={account.github} className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        LinkedIn
        <input name="linkedin" defaultValue={account.linkedin} className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
      </label>
      <button className="w-fit rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white">Guardar perfil</button>
    </form>
  );

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="relative h-36 bg-[#12081f]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(109,40,255,0.75),transparent_55%)]" />
        <div className="absolute -bottom-10 left-8">
          <span className="grid h-24 w-24 place-items-center rounded-full border-4 border-white bg-brand text-xl font-semibold text-white">
            {initials || "HT"}
          </span>
        </div>
      </div>
      <div className="px-6 pb-8 pt-14 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">{account.displayName}</h1>
            <p className="text-muted">
              {account.role === "company" ? account.companyName : account.area || "Talento HERORA"}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {account.city}
              </span>
              {account.github ? (
                <a href={account.github} className="inline-flex items-center gap-1.5 hover:text-brand">
                  GitHub
                </a>
              ) : null}
              {account.linkedin ? (
                <a href={account.linkedin} className="inline-flex items-center gap-1.5 hover:text-brand">
                  LinkedIn
                </a>
              ) : null}
            </div>
          </div>
          <a
            href="#editar"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm hover:bg-[#f4f2fb]"
          >
            <Pencil className="h-4 w-4" /> Editar perfil
          </a>
        </div>

        <div className="mt-8">
          <ProfileTabs
            resumen={
              <div className="grid gap-6 lg:grid-cols-[1fr_240px]">
                <div>
                  <h2 className="font-semibold">Sobre mí</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {account.bio || "Aún no hay bio. Complétala para que las empresas te conozcan."}
                  </p>
                  <h2 className="mt-8 font-semibold">Skills</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {account.skills.length ? account.skills.map((s) => <Pill key={s}>{s}</Pill>) : <p className="text-sm text-muted">Añade skills para activar el match.</p>}
                  </div>
                  <div className="mt-10">{form}</div>
                </div>
                <aside className="h-fit rounded-2xl bg-[#f8f6ff] p-5">
                  <p className="text-sm font-semibold">Estadísticas</p>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted">Proyectos</dt>
                      <dd className="font-semibold">{account.joinedProjects.length}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Certificaciones</dt>
                      <dd className="font-semibold">{enrolled.length}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Cursos</dt>
                      <dd className="font-semibold">{enrolled.length}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Match promedio</dt>
                      <dd className="font-semibold text-emerald-500">{score}%</dd>
                    </div>
                  </dl>
                </aside>
              </div>
            }
            proyectos={
              joined.length ? (
                <ul className="grid gap-3">
                  {joined.map((p) => (
                    <li key={p.slug} className="rounded-xl border border-violet-100 p-4">
                      <p className="font-medium">{p.title}</p>
                      <p className="text-sm text-muted">{p.partner}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">Todavía no te uniste a un proyecto.</p>
              )
            }
            certificaciones={
              enrolled.length ? (
                <ul className="grid gap-3">
                  {enrolled.map((slug) => (
                    <li key={slug} className="rounded-xl border border-violet-100 p-4">
                      {courses.find((c) => c.slug === slug)?.title ?? slug}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">Completa un módulo para ver certificaciones aquí.</p>
              )
            }
            experiencia={<p className="text-sm text-muted">Añade experiencia en tu bio y LinkedIn. HERORA prioriza proyectos y skills verificables.</p>}
            educacion={<p className="text-sm text-muted">Tu ruta HERORA cuenta como formación. Completa módulos para que aparezcan como certificaciones.</p>}
          />
        </div>
      </div>
    </div>
  );
}
