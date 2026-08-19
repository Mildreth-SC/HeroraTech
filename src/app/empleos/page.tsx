import { ButtonLink, Container, Eyebrow, Pill } from "@/components/ui";
import { listLiveJobs } from "@/lib/account";

export default async function EmpleosPage() {
  const jobs = await listLiveJobs();

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>HERORA Jobs</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">Oportunidades reales</h1>
      <p className="mt-4 max-w-2xl text-muted leading-7">
        Vacantes de la plataforma y las que publican las empresas desde su cuenta.
      </p>
      <div className="mt-10 space-y-4">
        {jobs.map((job) => (
          <article
            key={job.id}
            className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white/70 p-5 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h2 className="font-display text-2xl">{job.title}</h2>
              <p className="text-sm text-muted">
                {job.company} · {job.city} · {job.modality}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </div>
            <ButtonLink href={`/empleos/${job.id}`}>Ver y postular</ButtonLink>
          </article>
        ))}
      </div>
    </Container>
  );
}
