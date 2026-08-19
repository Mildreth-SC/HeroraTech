import { requestMentor } from "@/app/actions";
import { requireOnboarded } from "@/lib/account";
import { mentors } from "@/lib/data";
import { Star } from "lucide-react";

export default async function MentoriasPage() {
  const { account } = await requireOnboarded();

  return (
    <div>
      <h1 className="text-2xl font-semibold">Mentoras</h1>
      <p className="mt-1 text-sm text-muted">
        Pide 15 líneas sobre tu bloqueo de esta semana, no un “hola, mentóreame”.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {mentors.map((m) => {
          const requested = account.mentorRequests.some((r) => r.mentorSlug === m.slug);
          return (
            <article key={m.slug} className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-sm font-semibold text-white">
                  {m.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-xs text-muted">
                    {m.title} · {m.years} años
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">{m.focus}</p>
              <p className="mt-2 flex items-center gap-1 text-xs text-amber-500">
                <Star className="h-3.5 w-3.5 fill-current" /> 4.9
              </p>
              {requested ? (
                <p className="mt-4 text-sm text-brand">Solicitud enviada</p>
              ) : (
                <form action={requestMentor.bind(null, m.slug, m.name)} className="mt-4 grid gap-2">
                  <textarea
                    required
                    name="message"
                    rows={3}
                    placeholder="Tu nivel, el bloqueo de esta semana y la decisión que necesitas."
                    className="rounded-xl border border-ink/15 px-3 py-2 text-sm"
                  />
                  <button className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white">
                    Solicitar mentoría
                  </button>
                </form>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
