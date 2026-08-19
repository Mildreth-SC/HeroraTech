import Link from "next/link";
import { listLiveJobs, requireOnboarded } from "@/lib/account";
import { matchScore, skillGaps } from "@/lib/match";

export default async function MatchPage() {
  const { account } = await requireOnboarded();
  const jobs = await listLiveJobs();
  const matches = jobs
    .map((job) => ({
      job,
      score: matchScore(account.skills, job.skills),
      gaps: skillGaps(account.skills, job.skills),
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Match</h1>
      <p className="mt-1 text-sm text-muted">
        Ranking por skills de tu perfil contra cada vacante. Completa skills para que el % tenga sentido.
      </p>
      <div className="mt-6 space-y-3">
        {matches.map(({ job, score, gaps }) => (
          <Link
            key={job.id}
            href={`/empleos/${job.id}`}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm"
          >
            <div>
              <p className="font-medium">{job.title}</p>
              <p className="text-sm text-muted">{job.company}</p>
              <p className="mt-1 text-xs text-muted">
                {gaps.length ? `Falta evidenciar: ${gaps.join(", ")}` : "Cubres lo pedido"}
              </p>
            </div>
            <p className="text-lg font-semibold text-emerald-500">{score}%</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
