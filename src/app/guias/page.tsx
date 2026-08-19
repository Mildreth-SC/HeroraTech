import { Container, Eyebrow } from "@/components/ui";

const guides = [
  {
    title: "Cómo armar un portafolio junior que sí se abre",
    body: [
      "Tres proyectos bastan. Cada uno: el problema en una frase, lo que hiciste, el stack, un enlace que funcione. Un repo vacío con 12 certificados PDF no se lee.",
      "Pon captura. El README dice cómo correrlo. Si es datos, incluye la pregunta de negocio. Si es web, el móvil tiene que verse decente.",
      "Titular de LinkedIn concreto: rol + 3 skills + ciudad. “Apasionada de la innovación” no le dice nada a quien contrata en Manta.",
    ],
  },
  {
    title: "Qué preguntan en una entrevista junior (y cómo responder)",
    body: [
      "Van a pedir que expliques un proyecto. Estructura: problema, decisión, resultado, qué harías distinto. 90 segundos.",
      "SQL: “top N del último mes”. React: “qué es estado”. Linux: “qué es un permiso”. No memorices recetas: ensaya en voz alta con un ejemplo de la costa.",
      "Pregunta tú: cómo hacen code review, quién te acompaña el primer mes, qué se considera un buen trabajo a los 90 días.",
    ],
  },
  {
    title: "GitHub en 20 minutos, sin teatro",
    body: [
      "Un commit = un cambio entendible. Mensaje: “agrega filtro de ciudad en empleos”, no “update”.",
      "Nunca subas .env ni bases con datos personales. El .gitignore existe por una razón.",
      "Tu perfil HERORA debe pegar el mismo GitHub que LinkedIn. Inconsistencia = duda.",
    ],
  },
];

export default function GuiasPage() {
  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>Guías prácticas</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">Información que se usa el mismo día</h1>
      <p className="mt-4 max-w-2xl text-muted leading-7">
        No son frases motivacionales. Son criterios de contratación junior que
        las mentoras de HERORA usan cuando revisan perfiles.
      </p>
      <div className="mt-12 space-y-12">
        {guides.map((g) => (
          <article key={g.title} className="max-w-2xl">
            <h2 className="font-display text-2xl">{g.title}</h2>
            <div className="mt-4 space-y-3 text-[15px] leading-7">
              {g.body.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
