"use client";

import { Bookmark } from "lucide-react";
import { toggleSaveJob } from "@/app/actions";

export function SaveJobButton({ jobId, saved }: { jobId: string; saved: boolean }) {
  return (
    <form action={toggleSaveJob.bind(null, jobId)}>
      <button
        type="submit"
        aria-label={saved ? "Quitar de guardadas" : "Guardar vacante"}
        className={`rounded-full p-1.5 ${saved ? "text-brand" : "text-muted hover:text-brand"}`}
      >
        <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
      </button>
    </form>
  );
}
