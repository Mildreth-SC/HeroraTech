import { requestMentor } from "@/app/actions";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { getSessionAccount } from "@/lib/account";
import { mentors } from "@/lib/data";

export default async function MentorasPage() {
  const session = await getSessionAccount();

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>HERORA Mentors</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">Habla con alguien que ya contrató o fue contratada</h1>
      <p className="mt-4 max-w-2xl text-muted leading-7">
        Una solicitud útil dice: tu nivel, tu bloqueo de esta semana, y qué
        decisión necesitas. “Hola, mentóreame” no se puede responder.
      </p>
      <div className="mt-10 grid gap-8">
        {mentors.map((m) => {
          const requested = session?.account.mentorRequests.some((r) => r.mentorSlug === m.slug);
          return (
            <article key={m.slug} className="rounded-3xl bg-paper p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-orchid">{m.area}</p>
              <h2 className="mt-2 font-display text-2xl">{m.name}</h2>
              <p className="text-sm text-muted">
                {m.title} · {m.years} años
              </p>
              <p className="mt-4 max-w-2xl leading-7">{m.bio}</p>
              {m.topics?.length ? (
                <p className="mt-3 text-sm">Puede ayudarte con: {m.topics.join(" · ")}</p>
              ) : null}
              {session?.account.role === "talent" ? (
                requested ? (
                  <p className="mt-5 text-sm text-plum">Solicitud enviada. Revisa tu dashboard.</p>
                ) : (
                  <form action={requestMentor.bind(null, m.slug, m.name)} className="mt-5 grid max-w-xl gap-3">
                    <textarea
                      required
                      name="message"
                      rows={4}
                      placeholder="Ej: Terminé SQL y me trabo al armar el GROUP BY del ranking de productos. Tengo 5 h/semana. Quiero saber si postulo ya a CostaData o espero el proyecto."
                      className="rounded-xl border border-ink/15 bg-white px-3 py-2 text-sm"
                    />
                    <button className="w-fit rounded-full bg-ink px-4 py-2 text-sm text-cream">
                      Solicitar mentoría
                    </button>
                  </form>
                )
              ) : (
                <div className="mt-5">
                  <ButtonLink href="/sign-up">Entra para solicitar</ButtonLink>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </Container>
  );
}
