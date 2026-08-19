import { notFound } from "next/navigation";
import { modulePercent, requireOnboarded } from "@/lib/account";
import { courses } from "@/lib/data";
import { HeroraMark } from "@/components/logo";
import { PrintButton } from "@/components/print-button";

export default async function CertificadoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { account } = await requireOnboarded();
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();
  const pct = modulePercent(account, slug);
  const done = pct >= 100;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl bg-[#07040f] px-8 py-12 text-center text-white shadow-[0_24px_80px_rgba(109,40,255,0.35)] print:shadow-none">
        <div className="flex justify-center">
          <HeroraMark className="h-16 w-16" />
        </div>
        <p className="mt-4 text-[0.65rem] uppercase tracking-[0.4em] text-pink-300">HERORA TECH</p>
        <h1 className="font-display mt-6 text-3xl font-semibold md:text-4xl">
          {done ? "Constancia de ruta completada" : "Constancia de avance"}
        </h1>
        <p className="mt-6 text-lg">{account.displayName}</p>
        <p className="mt-2 text-white/70">
          {done ? "completó" : `lleva ${pct}% de`} <span className="text-white">{course.title}</span>
        </p>
        <p className="mt-6 text-[0.7rem] uppercase tracking-[0.2em] text-white/50">
          She Learns. She Builds. <span className="text-pink-400">She Leads.</span>
        </p>
        <p className="mt-8 text-xs text-white/40">
          Manta, Ecuador · {new Date().toLocaleDateString("es-EC")} · {pct}%
        </p>
      </div>
      <PrintButton />
    </div>
  );
}
