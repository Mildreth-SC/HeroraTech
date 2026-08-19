import Link from "next/link";
import { enrollInCourse } from "@/app/actions";
import { modulePercent, requireOnboarded } from "@/lib/account";
import { courses } from "@/lib/data";
import { Progress } from "@/components/ui";

export default async function AprenderPage() {
  const { account } = await requireOnboarded();

  return (
    <div>
      <h1 className="font-display text-3xl">HERORA Learn</h1>
      <p className="mt-2 text-muted">Inscribete y avanza módulo a módulo. El progreso se guarda en tu cuenta.</p>
      <div className="mt-6 grid gap-4">
        {courses.map((c) => {
          const enrolled = account.enrolled[c.slug] !== undefined;
          const pct = modulePercent(account, c.slug);
          return (
            <article key={c.slug} className="rounded-2xl border border-ink/10 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-xl">{c.title}</p>
                  <p className="text-sm text-muted">
                    {c.modules.length} módulos · {c.weeks} semanas
                  </p>
                </div>
                {enrolled ? (
                  <Link href={`/dashboard/aprender/${c.slug}`} className="rounded-full bg-brand px-4 py-2 text-sm text-white">
                    Continuar
                  </Link>
                ) : (
                  <form action={async () => { "use server"; await enrollInCourse(c.slug); }}>
                    <button className="rounded-full bg-brand px-4 py-2 text-sm text-white">Inscribirme</button>
                  </form>
                )}
              </div>
              {enrolled ? (
                <div className="mt-4">
                  <Progress value={pct} />
                  <p className="mt-2 text-xs text-muted">{pct}%</p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
