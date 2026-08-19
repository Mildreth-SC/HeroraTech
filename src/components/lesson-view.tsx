import type { Lesson } from "@/lib/curriculum";

export function LessonView({ lesson, index }: { lesson: Lesson; index: number }) {
  return (
    <article className="rounded-3xl bg-white p-6 md:p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-orchid">
        Módulo {index + 1} · {lesson.minutes} min
      </p>
      <h2 className="mt-2 font-display text-3xl">{lesson.title}</h2>
      <div className="mt-4">
        <p className="text-sm font-medium">Al terminar vas a poder:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
          {lesson.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </div>
      <div className="mt-6 space-y-4 text-[15px] leading-7">
        {lesson.body.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
      {lesson.example ? (
        <div className="mt-6 rounded-2xl bg-ink p-4 text-cream">
          <p className="text-xs uppercase tracking-[0.2em] text-brand">{lesson.example.label}</p>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-mono text-sm text-rose">
            {lesson.example.code}
          </pre>
        </div>
      ) : null}
      <div className="mt-6 rounded-2xl bg-paper p-5">
        <p className="text-sm font-medium">Práctica</p>
        <p className="mt-2 text-sm leading-7">{lesson.practice}</p>
      </div>
      <p className="mt-6 font-display text-xl italic text-plum">{lesson.takeaway}</p>
    </article>
  );
}
