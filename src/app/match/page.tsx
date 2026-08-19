import { Container, Eyebrow, Pill } from "@/components/ui";
import { getSessionAccount, listLiveJobs, listPublicTalent } from "@/lib/account";
import { matchLabel, matchScore } from "@/lib/match";

export default async function MatchPage() {
  const session = await getSessionAccount();
  const jobs = await listLiveJobs();
  const { live } = await listPublicTalent();
  const skills = session?.account.skills ?? [];
  const ranked = jobs
    .map((job) => ({ job, score: matchScore(skills, job.skills) }))
    .sort((a, b) => b.score - a.score);

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>HERORA Match</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">Habilidades contra vacantes</h1>
      {skills.length === 0 ? (
        <p className="mt-4 max-w-2xl text-muted leading-7">
          Entra y completa tu perfil. El match usa tus skills reales, no un ejemplo.
        </p>
      ) : (
        <p className="mt-6 text-sm">
          Perfil: <strong>{session?.account.displayName}</strong> · {skills.join(" · ")}
        </p>
      )}
      <div className="mt-8 space-y-4">
        {ranked.map(({ job, score }) => (
          <a
            key={job.id}
            href={`/empleos/${job.id}`}
            className="grid gap-4 rounded-2xl border border-ink/10 p-5 md:grid-cols-[120px_1fr]"
          >
            <div>
              <p className="font-display text-4xl italic text-orchid">{skills.length ? `${score}%` : "—"}</p>
              <p className="text-xs text-muted">{skills.length ? matchLabel(score) : "Inicia sesión"}</p>
            </div>
            <div>
              <h2 className="font-display text-xl">{job.title}</h2>
              <p className="text-sm text-muted">
                {job.company} · {job.city}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
      <h2 className="mt-14 font-display text-2xl">Talento registrado</h2>
      {live.length === 0 ? (
        <p className="mt-3 text-sm text-muted">
          Cuando una mujer cree su cuenta y complete el perfil, aparecerá aquí.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {live.map((t) => (
            <a key={t.slug} href={`/talento/${t.slug}`} className="rounded-2xl bg-paper p-5 hover:bg-rose/40">
              <p className="font-display text-xl">{t.name}</p>
              <p className="text-sm text-muted">
                {t.role} · {t.city}
              </p>
            </a>
          ))}
        </div>
      )}
    </Container>
  );
}
