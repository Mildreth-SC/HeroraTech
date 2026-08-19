import { notFound } from "next/navigation";
import { enrollInCourse } from "@/app/actions";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { LessonView } from "@/components/lesson-view";
import { getLesson, getLessons } from "@/lib/curriculum";
import { getSessionAccount } from "@/lib/account";
import { courses } from "@/lib/data";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export default async function CursoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  const lessons = getLessons(slug);
  if (!course) notFound();
  const preview = getLesson(slug, 0);
  const session = await getSessionAccount();
  const enrolled = session?.account.enrolled[slug] !== undefined;

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>{course.area} · {course.weeks} semanas</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">{course.title}</h1>
      <p className="mt-4 max-w-2xl text-muted leading-7">{course.summary}</p>
      <p className="mt-4 max-w-2xl text-sm leading-7">
        Cada módulo trae explicación, ejemplo y una práctica que puedes hacer el mismo día.
        El primer módulo está abierto aquí. El resto se guarda en tu cuenta cuando te inscribes.
      </p>
      <ol className="mt-10 space-y-3">
        {lessons.map((l, i) => (
          <li key={l.title} className="flex justify-between gap-4 rounded-2xl bg-paper px-5 py-4">
            <span>
              <span className="text-orchid">0{i + 1} </span>
              {l.title}
            </span>
            <span className="text-sm text-muted">{l.minutes} min</span>
          </li>
        ))}
      </ol>
      {preview ? (
        <div className="mt-12">
          <h2 className="mb-4 font-display text-2xl">Empieza a leer ahora — módulo 1</h2>
          <LessonView lesson={preview} index={0} />
        </div>
      ) : null}
      <div className="mt-10">
        {session?.account.onboarded ? (
          enrolled ? (
            <ButtonLink href={`/dashboard/aprender/${course.slug}`}>Continuar en mi dashboard</ButtonLink>
          ) : (
            <form action={enrollInCourse.bind(null, course.slug)}>
              <button className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white">
                Inscribirme y guardar progreso
              </button>
            </form>
          )
        ) : (
          <ButtonLink href="/sign-up">Crear cuenta para inscribirme</ButtonLink>
        )}
      </div>
    </Container>
  );
}
