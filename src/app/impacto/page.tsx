import { Container } from "@/components/ui";

export default function ImpactoPage() {
  return (
    <div className="bg-[#07040f] text-white">
      <Container className="py-16 md:py-24">
        <p className="text-sm text-violet-300">HERORA Impact</p>
        <h1 className="mt-3 text-4xl font-semibold md:text-5xl">
          Medimos lo que importa: mujeres contratadas.
        </h1>
        <p className="mt-5 max-w-2xl leading-7 text-white/65">
          Estas cifras son la escala a la que apuntamos. El piloto en Manta sigue
          en marcha: Women Hired es la métrica estrella.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <p className="text-3xl font-semibold md:text-4xl">1,250+</p>
            <p className="mt-1 text-sm text-white/55">Mujeres capacitadas</p>
          </div>
          <div>
            <p className="text-3xl font-semibold md:text-4xl">320+</p>
            <p className="mt-1 text-sm text-white/55">Proyectos realizados</p>
          </div>
          <div>
            <p className="text-3xl font-semibold md:text-4xl">75+</p>
            <p className="mt-1 text-sm text-white/55">Empresas aliadas</p>
          </div>
          <div>
            <p className="text-3xl font-semibold md:text-4xl">92%</p>
            <p className="mt-1 text-sm text-white/55">Crecimiento profesional</p>
          </div>
        </div>
        <blockquote className="mt-16 max-w-3xl text-2xl text-violet-200 md:text-3xl">
          Porque el talento existe. Lo que muchas veces falta es la oportunidad.
        </blockquote>
      </Container>
    </div>
  );
}
