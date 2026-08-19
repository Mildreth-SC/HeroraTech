import Link from "next/link";
import { modulePercent, requireOnboarded } from "@/lib/account";
import { courses } from "@/lib/data";
import { Progress } from "@/components/ui";

export default async function CertificacionesPage() {
  const { account } = await requireOnboarded();
  const enrolled = Object.keys(account.enrolled);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Certificaciones</h1>
      <p className="mt-1 text-sm text-muted">
        Se generan al avanzar módulos. El certificado vale si hay proyecto y skills, no solo el check.
      </p>
      <div className="mt-6 grid gap-4">
        {(enrolled.length ? enrolled : []).map((slug) => {
          const c = courses.find((x) => x.slug === slug);
          const pct = modulePercent(account, slug);
          return (
            <Link key={slug} href={`/dashboard/certificaciones/${slug}`} className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium">{c?.title ?? slug}</p>
                <span className="text-sm text-brand">{pct >= 100 ? "Completada" : `${pct}%`}</span>
              </div>
              <div className="mt-3">
                <Progress value={pct} />
              </div>
            </Link>
          );
        })}
        {enrolled.length === 0 ? (
          <p className="text-sm text-muted">
            Aún no hay certificaciones.{" "}
            <Link href="/dashboard/aprender" className="text-brand">
              Empieza una ruta
            </Link>
            .
          </p>
        ) : null}
      </div>
    </div>
  );
}
