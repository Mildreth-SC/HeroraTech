"use client";

import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { ApplyButton } from "@/components/apply-button";
import { SaveJobButton } from "@/components/save-job-button";
import { Pill } from "@/components/ui";
import type { Job } from "@/lib/types";

type Row = {
  job: Job;
  score: number;
  applied: boolean;
  saved: boolean;
};

export function JobBoard({ rows, query = "" }: { rows: Row[]; query?: string }) {
  const [area, setArea] = useState("");
  const [level, setLevel] = useState("");
  const [city, setCity] = useState("");
  const [modality, setModality] = useState("");
  const [q, setQ] = useState(query);

  const filtered = useMemo(
    () =>
      rows.filter(({ job }) => {
        const hay = `${job.title} ${job.company} ${job.skills.join(" ")}`.toLowerCase();
        if (q && !hay.includes(q.toLowerCase())) return false;
        if (area && job.area !== area) return false;
        if (level && job.type !== level) return false;
        if (city && job.city !== city) return false;
        if (modality && job.modality !== modality) return false;
        return true;
      }),
    [rows, q, area, level, city, modality],
  );

  const areas = [...new Set(rows.map((r) => r.job.area))];
  const levels = [...new Set(rows.map((r) => r.job.type))];
  const cities = [...new Set(rows.map((r) => r.job.city))];
  const modalities = [...new Set(rows.map((r) => r.job.modality))];

  return (
    <div>
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar puesto, empresa o skill..."
          className="w-full rounded-full bg-[#f4f2fb] px-4 py-2.5 text-sm outline-none ring-brand/20 focus:ring-2"
        />
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          <select value={area} onChange={(e) => setArea(e.target.value)} className="rounded-full border border-ink/10 bg-white px-3 py-2 text-sm">
            <option value="">Área</option>
            {areas.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-full border border-ink/10 bg-white px-3 py-2 text-sm">
            <option value="">Nivel</option>
            {levels.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <select value={city} onChange={(e) => setCity(e.target.value)} className="rounded-full border border-ink/10 bg-white px-3 py-2 text-sm">
            <option value="">Ubicación</option>
            {cities.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <select value={modality} onChange={(e) => setModality(e.target.value)} className="rounded-full border border-ink/10 bg-white px-3 py-2 text-sm">
            <option value="">Modalidad</option>
            {modalities.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {filtered.map(({ job, score, applied, saved }) => (
          <article key={job.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold">{job.title}</h2>
                    <p className="text-sm text-muted">{job.company}</p>
                  </div>
                  <SaveJobButton jobId={job.id} saved={saved} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="h-4 w-4" />
                  {job.city} · {job.modality}
                </p>
              </div>
              <div className="flex w-full flex-col items-end gap-3 sm:w-auto">
                <p className="text-sm font-semibold text-emerald-500">{score}% Match</p>
                <ApplyButton jobId={job.id} title={job.title} company={job.company} applied={applied} />
              </div>
            </div>
          </article>
        ))}
        {filtered.length === 0 ? <p className="text-sm text-muted">No hay vacantes con esos filtros.</p> : null}
      </div>
    </div>
  );
}
