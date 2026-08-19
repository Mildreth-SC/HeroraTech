"use client";

import { useState } from "react";
import type { ReactNode } from "react";

const tabs = ["Resumen", "Proyectos", "Certificaciones", "Experiencia", "Educación"] as const;

export function ProfileTabs({
  resumen,
  proyectos,
  certificaciones,
  experiencia,
  educacion,
}: {
  resumen: ReactNode;
  proyectos: ReactNode;
  certificaciones: ReactNode;
  experiencia: ReactNode;
  educacion: ReactNode;
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Resumen");
  const panel = {
    Resumen: resumen,
    Proyectos: proyectos,
    Certificaciones: certificaciones,
    Experiencia: experiencia,
    Educación: educacion,
  }[tab];

  return (
    <div>
      <div className="flex flex-wrap gap-1 border-b border-ink/10">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm ${
              tab === t ? "border-b-2 border-brand font-medium text-brand" : "text-muted"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="pt-6">{panel}</div>
    </div>
  );
}
