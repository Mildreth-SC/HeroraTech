import { ButtonLink, Container, Eyebrow } from "@/components/ui";

const items = [
  "Registro y diagnóstico de habilidades",
  "Rutas de aprendizaje con progreso y certificado",
  "Proyectos reales para el portafolio",
  "Mentoría con profesionales",
  "Bolsa de empleo y matching",
  "Preparación para entrevistas",
];

export default function ParaMujeresPage() {
  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>Talento</Eyebrow>
      <h1 className="mt-3 max-w-3xl font-display text-4xl md:text-5xl">
        Aprende. Construye. Conecta. Crece.
      </h1>
      <p className="mt-5 max-w-2xl leading-7 text-muted">
        Una mujer llega diciendo “quiero aprender tecnología”. Queremos que
        pueda salir diciendo “tengo las habilidades, tengo experiencia, tengo
        un portafolio y estoy lista para trabajar”.
      </p>
      <ul className="mt-10 grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="rounded-2xl border border-ink/10 bg-white/70 px-5 py-4">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/sign-up">Crear mi perfil</ButtonLink>
        <ButtonLink href="/programas" variant="ghost">
          Ver programas
        </ButtonLink>
        <ButtonLink href="/dashboard" variant="ghost">
          Ver mi espacio
        </ButtonLink>
      </div>
    </Container>
  );
}
