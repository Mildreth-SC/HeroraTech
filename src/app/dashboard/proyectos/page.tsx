import { joinProject } from "@/app/actions";
import { Pill } from "@/components/ui";
import { requireOnboarded } from "@/lib/account";
import { projects } from "@/lib/data";

export default async function DashboardProyectosPage() {
  const { account } = await requireOnboarded();

  return (
    <div>
      <h1 className="font-display text-3xl">Proyectos</h1>
      <div className="mt-6 grid gap-4">
        {projects.map((p) => {
          const joined = account.joinedProjects.includes(p.slug);
          return (
            <article key={p.slug} className="rounded-2xl bg-white p-5">
              <p className="text-xs text-orchid">{joined ? "En tu portafolio" : p.status}</p>
              <h2 className="mt-1 font-display text-xl">{p.title}</h2>
              <p className="text-sm text-muted">{p.partner}</p>
              <p className="mt-2 text-sm">{p.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.skills.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
              {joined ? null : (
                <form
                  action={async () => {
                    "use server";
                    await joinProject(p.slug);
                  }}
                  className="mt-4"
                >
                  <button className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white">
                    Unirme al proyecto
                  </button>
                </form>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
