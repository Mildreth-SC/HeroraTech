import { joinProject } from "@/app/actions";
import { ButtonLink, Container, Eyebrow, Pill } from "@/components/ui";
import { getSessionAccount } from "@/lib/account";
import { projects } from "@/lib/data";

export default async function ProyectosPage() {
  const session = await getSessionAccount();

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>HERORA Projects</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">Retos con problema, entrega y fecha</h1>
      <p className="mt-4 max-w-2xl text-muted leading-7">
        Unirte guarda el reto en tu portafolio HERORA. El siguiente paso es el
        entregable (README + hallazgo), no solo el botón.
      </p>
      <div className="mt-10 grid gap-6">
        {projects.map((p) => {
          const joined = session?.account.joinedProjects.includes(p.slug);
          return (
            <article key={p.slug} className="rounded-3xl border border-ink/10 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-orchid">
                {p.status} · {p.duration}
              </p>
              <h2 className="mt-2 font-display text-2xl">{p.title}</h2>
              <p className="text-sm text-muted">{p.partner}</p>
              <p className="mt-4 leading-7">{p.problem ?? p.summary}</p>
              {p.deliverables?.length ? (
                <div className="mt-4">
                  <p className="text-sm font-medium">Entregables</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">
                    {p.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                {p.skills.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
              {p.status === "Completado" ? (
                <p className="mt-4 text-sm text-muted">Cerrado. Sirve como referencia de qué se espera.</p>
              ) : session?.account.role === "talent" ? (
                joined ? (
                  <p className="mt-5 text-sm text-plum">Ya está en tu portafolio HERORA. Arma el README esta semana.</p>
                ) : (
                  <form
                    action={async () => {
                      "use server";
                      await joinProject(p.slug);
                    }}
                    className="mt-5"
                  >
                    <button className="rounded-full bg-ink px-4 py-2 text-sm text-cream">
                      Unirme y tomar el reto
                    </button>
                  </form>
                )
              ) : (
                <div className="mt-5">
                  <ButtonLink href="/sign-up">Crear cuenta para unirte</ButtonLink>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </Container>
  );
}
