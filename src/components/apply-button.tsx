"use client";

import { applyToJob } from "@/app/actions";

export function ApplyButton({
  jobId,
  title,
  company,
  applied,
}: {
  jobId: string;
  title: string;
  company: string;
  applied: boolean;
}) {
  if (applied) {
    return (
      <p className="rounded-full bg-violet-100 px-5 py-2.5 text-sm text-brand">Ya postulaste</p>
    );
  }
  return (
    <form action={applyToJob.bind(null, jobId, title, company)}>
      <button className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-500">
        Postularme
      </button>
    </form>
  );
}
