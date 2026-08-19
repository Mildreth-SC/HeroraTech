import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { companies } from "@/lib/data";

export default function ParaEmpresasPage() {
  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>HERORA for Business</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl md:text-5xl">
        Encuentra talento tecnológico femenino preparado.
      </h1>
      <p className="mt-5 max-w-2xl leading-7 text-muted">
        Las empresas son el cliente que sostiene el modelo: recruitment, talent
        pool, challenges, corporate training y contratación. El talento accede
        con precios accesibles o de forma gratuita en la etapa formativa.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {[
          "Buscar talento por skills y HERORA Score",
          "Publicar vacantes junior y pasantías",
          "Lanzar retos y proyectos reales",
          "Patrocinar cohortes y mentorías",
        ].map((item) => (
          <p key={item} className="rounded-2xl bg-paper px-5 py-4">
            {item}
          </p>
        ))}
      </div>
      <h2 className="mt-14 font-display text-2xl">Empresas del piloto</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {companies.map((c) => (
          <article key={c.slug} className="rounded-2xl border border-ink/10 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-orchid">{c.industry}</p>
            <h3 className="mt-1 font-display text-xl">{c.name}</h3>
            <p className="text-sm text-muted">{c.city}</p>
            <p className="mt-3 text-sm leading-6">{c.blurb}</p>
          </article>
        ))}
      </div>
      <div className="mt-10">
        <ButtonLink href="/sign-up">Crear cuenta empresa</ButtonLink>
      </div>
    </Container>
  );
}
