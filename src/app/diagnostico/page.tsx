"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { saveDiagnosis } from "@/app/actions";
import { Container, Eyebrow } from "@/components/ui";
import { recommendedCourse } from "@/lib/curriculum";

const areas = [
  { id: "Data Science", label: "Datos y Excel / dashboards" },
  { id: "Programación", label: "Páginas web y producto digital" },
  { id: "Inteligencia Artificial", label: "IA aplicada (con criterio, no magia)" },
  { id: "Ciberseguridad", label: "Seguridad, redes y operación" },
];

export default function DiagnosticoPage() {
  const [area, setArea] = useState("Data Science");
  const [experience, setExperience] = useState("none");
  const [goal, setGoal] = useState("Quiero aprender");
  const [hours, setHours] = useState("5");
  const [done, setDone] = useState(false);

  const result = useMemo(() => {
    const slug = recommendedCourse(area, goal);
    const pace =
      hours === "3"
        ? "1 módulo por semana (suave)"
        : hours === "8"
          ? "2 módulos por semana"
          : "1–2 módulos por semana";
    const first =
      experience === "none"
        ? "Empieza por el módulo 1 y no te saltes la práctica. La herramienta viene después de la pregunta."
        : experience === "some"
          ? "Lee el módulo 1 igual: ahí está el criterio HERORA. Luego avanza más rápido en lo que ya sabes."
          : "Usa los módulos como checklist de huecos. El proyecto y el Demo Day son tu prioridad.";
    return { slug, pace, first };
  }, [area, goal, hours, experience]);

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>Diagnóstico · 2 minutos</Eyebrow>
      <h1 className="mt-3 max-w-2xl font-display text-4xl">
        Te decimos por dónde empezar. Sin adivinar.
      </h1>
      <p className="mt-4 max-w-xl text-muted leading-7">
        No es un test de IQ. Es para recomendarte una ruta, un ritmo y el primer
        paso concreto en HERORA.
      </p>
      <form
        className="mt-10 grid max-w-xl gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        <fieldset>
          <legend className="text-sm font-medium">Qué te tira más</legend>
          <div className="mt-3 grid gap-2">
            {areas.map((a) => (
              <label key={a.id} className="flex items-start gap-2 rounded-xl bg-paper px-4 py-3 text-sm">
                <input type="radio" name="area" checked={area === a.id} onChange={() => setArea(a.id)} />
                {a.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-medium">Experiencia con código o datos</legend>
          <select
            className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-3 py-2"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          >
            <option value="none">Casi nada: Excel, YouTube, curiosidad</option>
            <option value="some">He hecho tutoriales o la U, pero sin portafolio</option>
            <option value="yes">Ya programo o analizo y quiero empleo</option>
          </select>
        </fieldset>
        <label className="grid gap-1 text-sm font-medium">
          Objetivo ahora
          <select
            className="rounded-xl border border-ink/15 bg-white px-3 py-2 font-normal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          >
            <option>Quiero aprender</option>
            <option>Quiero conseguir empleo</option>
            <option>Quiero mentoría</option>
            <option>Quiero desarrollar proyectos</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Horas por semana
          <select
            className="rounded-xl border border-ink/15 bg-white px-3 py-2 font-normal"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          >
            <option value="3">3 h — constante lenta</option>
            <option value="5">5 h — ritmo HERORA</option>
            <option value="8">8 h o más — acelerar</option>
          </select>
        </label>
        <button className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white">
          Ver mi ruta
        </button>
      </form>
      {done ? (
        <section className="mt-10 max-w-xl rounded-3xl bg-ink p-6 text-cream">
          <p className="text-xs uppercase tracking-[0.25em] text-violet-300">Recomendación</p>
          <h2 className="mt-3 font-display text-3xl">Empieza por esa ruta</h2>
          <p className="mt-3 text-rose leading-7">{result.first}</p>
          <p className="mt-3 text-sm">Ritmo sugerido: {result.pace}.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/programas/${result.slug}`}
              className="rounded-full bg-brand px-4 py-2 text-sm text-white"
            >
              Leer el módulo 1 ahora
            </Link>
            <Link href="/sign-up" className="rounded-full border border-cream/30 px-4 py-2 text-sm">
              Crear cuenta y guardar progreso
            </Link>
            <form action={saveDiagnosis}>
              <input type="hidden" name="area" value={area} />
              <input type="hidden" name="goal" value={goal} />
              <input type="hidden" name="slug" value={result.slug} />
              <button className="rounded-full bg-white px-4 py-2 text-sm text-ink">
                Ya tengo cuenta: guardar ruta
              </button>
            </form>
          </div>
        </section>
      ) : null}
    </Container>
  );
}
