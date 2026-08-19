import { Container, Eyebrow } from "@/components/ui";

const faqs = [
  {
    q: "¿HERORA es una plataforma de cursos?",
    a: "Los cursos existen, pero el producto es el camino completo: práctica, proyecto, perfil, matching y postulaciones. Un certificado solo no es el objetivo.",
  },
  {
    q: "¿Cuánto cuesta para una mujer que empieza?",
    a: "La cohorte formativa está pensada para ser accesible o gratuita en la etapa inicial. El modelo de negocio se sostiene con empresas (reclutamiento, retos, talent pool), no con ahogar a estudiantes.",
  },
  {
    q: "¿Necesito título universitario?",
    a: "No es un requisito de la plataforma. Lo que se evalúa es evidencia: práctica de módulos, GitHub, proyecto y cómo explicas tu trabajo.",
  },
  {
    q: "¿Las vacantes son reales?",
    a: "Hay vacantes de la red HERORA (partners de la cohorte) y las que una empresa publica al crear cuenta. Al postular, queda registrado en tu perfil.",
  },
  {
    q: "¿Qué datos guardan?",
    a: "Tu cuenta (Clerk) y el perfil profesional que tú llenas: skills, cursos, postulaciones, proyectos. No vendas magia con cifras inventadas de impacto: el piloto publica números solo cuando existen.",
  },
  {
    q: "Soy empresa, ¿cómo empiezo?",
    a: "Crea cuenta, marca rol empresa, publica una vacante junior o un reto. El matching ordena talento por skills, no por contactos.",
  },
];

export default function FaqPage() {
  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>Preguntas reales</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">Antes de inscribirte, esto</h1>
      <dl className="mt-10 max-w-2xl space-y-8">
        {faqs.map((f) => (
          <div key={f.q}>
            <dt className="font-display text-xl">{f.q}</dt>
            <dd className="mt-2 leading-7 text-muted">{f.a}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
