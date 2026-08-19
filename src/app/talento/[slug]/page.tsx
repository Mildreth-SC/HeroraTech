import { notFound } from "next/navigation";
import { ButtonLink, Container, Eyebrow, Pill } from "@/components/ui";
import { listPublicTalent } from "@/lib/account";
import { talents } from "@/lib/data";

export default async function TalentoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { live, extras } = await listPublicTalent();
  const talent = [...live, ...extras, ...talents].find((t) => t.slug === slug);
  if (!talent) notFound();

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>HERORA Profile</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">{talent.name}</h1>
      <p className="mt-2 text-muted">
        {talent.role} · {talent.city} · {talent.level}
      </p>
      <p className="mt-6 max-w-2xl leading-7">{talent.bio}</p>
      <div className="mt-8 rounded-3xl bg-ink p-6 text-cream md:w-64">
        <p className="text-xs uppercase tracking-[0.25em] text-brand">HERORA Score</p>
        <p className="mt-2 text-5xl font-semibold text-brand">{talent.score}/100</p>
      </div>
      <h2 className="mt-10 font-display text-2xl">Skills</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {talent.skills.map((s) => (
          <Pill key={s}>{s}</Pill>
        ))}
      </div>
      {talent.projects.length > 0 ? (
        <>
          <h2 className="mt-10 font-display text-2xl">Projects</h2>
          <ul className="mt-3 space-y-2">
            {talent.projects.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </>
      ) : null}
      <div className="mt-10 flex gap-3">
        {talent.github ? (
          <ButtonLink href={talent.github} variant="ghost">
            GitHub
          </ButtonLink>
        ) : null}
        {talent.linkedin ? (
          <ButtonLink href={talent.linkedin} variant="ghost">
            LinkedIn
          </ButtonLink>
        ) : null}
      </div>
    </Container>
  );
}
