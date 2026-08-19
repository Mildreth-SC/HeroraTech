import { notFound } from "next/navigation";
import Link from "next/link";
import { completeNextModule } from "@/app/actions";
import { LessonView } from "@/components/lesson-view";
import { Progress } from "@/components/ui";
import { modulePercent, requireOnboarded } from "@/lib/account";
import { getLesson, getLessons } from "@/lib/curriculum";
import { courses } from "@/lib/data";

export default async function CursoDashboardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  const lessons = getLessons(slug);
  if (!course || lessons.length === 0) notFound();
  const { account } = await requireOnboarded();
  const done = account.enrolled[slug] ?? 0;
  const current = getLesson(slug, Math.min(done, lessons.length - 1));
  const pct = modulePercent(account, slug);
  const finished = done >= lessons.length;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-orchid">{course.area}</p>
        <h1 className="mt-2 font-display text-3xl">{course.title}</h1>
        <p className="mt-2 text-muted">{course.summary}</p>
        <div className="mt-4 max-w-md">
          <Progress value={pct} />
          <p className="mt-2 text-sm text-muted">
            {Math.min(done, lessons.length)} de {lessons.length} módulos · {pct}%
          </p>
        </div>
      </div>

      {finished ? (
        <div className="rounded-3xl bg-ink p-6 text-cream">
          <p className="font-display text-2xl">Ruta completada</p>
          <p className="mt-2 text-rose leading-7">
            Ya tienes el contenido y la práctica. Siguiente paso útil: sube el entregable a
            GitHub, pide una mentora, y postula a una vacante cuyo match te muestre las skills
            que ya cubres.
          </p>
          <Link
            href={`/dashboard/certificaciones/${slug}`}
            className="mt-5 inline-flex rounded-full bg-brand px-4 py-2 text-sm text-white"
          >
            Ver constancia
          </Link>
        </div>
      ) : current ? (
        <LessonView lesson={current} index={done} />
      ) : null}

      {!finished ? (
        <form
          action={async () => {
            "use server";
            await completeNextModule(slug);
          }}
        >
          <button className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white">
            Completé la práctica de este módulo
          </button>
        </form>
      ) : null}

      <section>
        <h2 className="font-display text-xl">Todos los módulos</h2>
        <ol className="mt-4 space-y-2 text-sm">
          {lessons.map((l, i) => (
            <li key={l.title} className={i < done ? "text-plum" : "text-muted"}>
              {i < done ? "✓" : i === done ? "→" : `${i + 1}.`} {l.title}
              <span className="text-xs"> · {l.minutes} min</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
