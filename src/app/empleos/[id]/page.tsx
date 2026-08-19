import { notFound } from "next/navigation";
import { ApplyButton } from "@/components/apply-button";
import { ButtonLink, Container, Eyebrow, Pill } from "@/components/ui";
import { getJobById, getSessionAccount } from "@/lib/account";
import { recommendedCourse } from "@/lib/curriculum";
import { matchLabel, matchScore, skillGaps, skillHits } from "@/lib/match";

export default async function EmpleoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) notFound();
  const session = await getSessionAccount();
  const skills = session?.account.skills ?? [];
  const score = skills.length ? matchScore(skills, job.skills) : null;
  const gaps = skillGaps(skills, job.skills);
  const hits = skillHits(skills, job.skills);
  const applied = session?.account.applications.some((a) => a.jobId === job.id) ?? false;
  const course = recommendedCourse(job.area);

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>
        {job.type} · {job.modality} · {job.area}
      </Eyebrow>
      <h1 className="mt-3 font-display text-4xl">{job.title}</h1>
      <p className="mt-2 text-muted">
        {job.company} · {job.city} · {job.salary}
      </p>
      <p className="mt-6 max-w-2xl leading-7">{job.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {job.skills.map((s) => (
          <Pill key={s}>{s}</Pill>
        ))}
      </div>
      {job.responsibilities?.length ? (
        <section className="mt-10 max-w-2xl">
          <h2 className="font-display text-2xl">Qué vas a hacer</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
            {job.responsibilities.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {job.requirements?.length ? (
        <section className="mt-8 max-w-2xl">
          <h2 className="font-display text-2xl">Requisitos</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
            {job.requirements.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {job.niceToHave?.length ? (
        <section className="mt-8 max-w-2xl">
          <h2 className="font-display text-2xl">Suma, no bloquea</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted">
            {job.niceToHave.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {job.benefits?.length ? (
        <section className="mt-8 max-w-2xl">
          <h2 className="font-display text-2xl">Qué ofrece</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
            {job.benefits.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {score !== null ? (
        <div className="mt-10 max-w-2xl rounded-3xl bg-ink p-6 text-cream">
          <p className="text-xs uppercase tracking-[0.25em] text-violet-300">HERORA Match</p>
          <p className="mt-3 text-5xl font-semibold text-emerald-400">{score}%</p>
          <p className="mt-2 text-sm text-rose">{matchLabel(score)}</p>
          {hits.length ? (
            <p className="mt-4 text-sm">Ya cubres: {hits.join(", ")}.</p>
          ) : (
            <p className="mt-4 text-sm">Aún no marcaste estas skills en tu perfil.</p>
          )}
          {gaps.length ? (
            <p className="mt-2 text-sm text-rose">
              Te falta evidenciar: {gaps.join(", ")}.{" "}
              <a className="underline" href={`/programas/${course}`}>
                Ver la ruta que las cubre
              </a>
              .
            </p>
          ) : (
            <p className="mt-2 text-sm">Perfil alineado: postula y prepara el pitch de 90 segundos.</p>
          )}
        </div>
      ) : (
        <p className="mt-8 max-w-xl text-sm leading-7 text-muted">
          Crea cuenta y llena skills para ver qué te falta vs esta vacante — no adivines.
        </p>
      )}
      <div className="mt-8">
        {session?.account.role === "talent" ? (
          <ApplyButton jobId={job.id} title={job.title} company={job.company} applied={applied} />
        ) : (
          <ButtonLink href="/sign-up">Crear cuenta para postular</ButtonLink>
        )}
      </div>
    </Container>
  );
}
