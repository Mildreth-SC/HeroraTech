import { JobBoard } from "@/components/job-board";
import { listLiveJobs, requireOnboarded } from "@/lib/account";
import { matchScore } from "@/lib/match";

export default async function DashboardEmpleosPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const { account } = await requireOnboarded();
  const jobs = await listLiveJobs();
  const applied = new Set(account.applications.map((a) => a.jobId));
  const saved = new Set(account.savedJobs);
  const rows = jobs
    .map((job) => ({
      job,
      score: matchScore(account.skills, job.skills),
      applied: applied.has(job.id),
      saved: saved.has(job.id),
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Bolsa de empleo</h1>
      <p className="mt-1 text-sm text-muted">
        {account.applications.length > 0
          ? `${account.applications.length} postulaciones enviadas`
          : "Filtra, guarda y postula. El % es match de skills, no una promesa de contrato."}
      </p>
      {account.applications.length > 0 ? (
        <ul className="mt-4 rounded-2xl bg-white px-5 py-4 text-sm shadow-sm">
          {account.applications.slice(0, 5).map((a) => (
            <li key={a.jobId} className="flex justify-between gap-3 py-1">
              <span>
                {a.title} · {a.company}
              </span>
              <span className="text-brand">Enviada</span>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-6">
        <JobBoard rows={rows} query={q ?? ""} />
      </div>
    </div>
  );
}
