import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { mission, objectives, vision } from "@/lib/data";

export default function NosotrosPage() {
  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>Sobre HERORA</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl md:text-5xl">
        Convertimos talento femenino en tecnología, experiencia y oportunidades.
      </h1>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <section className="rounded-3xl bg-ink p-8 text-cream">
          <p className="text-xs uppercase tracking-[0.25em] text-brand">Misión</p>
          <p className="mt-4 leading-7">{mission}</p>
        </section>
        <section className="rounded-3xl bg-plum p-8 text-cream">
          <p className="text-xs uppercase tracking-[0.25em] text-brand">Visión</p>
          <p className="mt-4 leading-7">{vision}</p>
        </section>
      </div>
      <section className="mt-14">
        <h2 className="font-display text-3xl">Objetivo general</h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted">{objectives.general}</p>
        <h3 className="mt-10 font-display text-2xl">Objetivos específicos</h3>
        <ol className="mt-5 space-y-3">
          {objectives.specific.map((item, i) => (
            <li key={item} className="flex gap-3 text-sm leading-6">
              <span className="text-orchid">0{i + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>
      <div className="mt-12 flex gap-3">
        <ButtonLink href="/sign-up">Inscribirme</ButtonLink>
        <ButtonLink href="/para-empresas" variant="ghost">
          Soy empresa
        </ButtonLink>
      </div>
    </Container>
  );
}
