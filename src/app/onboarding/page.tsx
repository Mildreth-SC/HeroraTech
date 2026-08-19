import { redirect } from "next/navigation";
import { completeOnboarding } from "@/app/actions";
import { getSessionAccount } from "@/lib/account";
import { SKILL_OPTIONS } from "@/lib/types";
import { Container, Eyebrow } from "@/components/ui";

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ rol?: string }>;
}) {
  const session = await getSessionAccount();
  if (!session) redirect("/sign-up");
  if (session.account.onboarded) redirect("/dashboard");
  const { rol } = await searchParams;
  const defaultRole = rol === "empresa" ? "company" : "talent";

  return (
    <Container className="py-16 md:py-20">
      <Eyebrow>Crear tu cuenta HERORA</Eyebrow>
      <h1 className="mt-3 font-display text-4xl">Quién eres en la plataforma</h1>
      <p className="mt-4 max-w-xl text-muted leading-7">
        Esto no es una lista de espera. Este perfil es el que las empresas y el
        matching van a usar.
      </p>
      <form action={completeOnboarding} className="mt-8 grid max-w-xl gap-4">
        <fieldset className="flex gap-2">
          <label className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm">
            <input type="radio" name="role" value="talent" defaultChecked={defaultRole === "talent"} />
            Soy talento
          </label>
          <label className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm">
            <input type="radio" name="role" value="company" defaultChecked={defaultRole === "company"} />
            Soy empresa
          </label>
        </fieldset>
        <label className="grid gap-1 text-sm">
          Nombre o empresa
          <input required name="name" defaultValue={session.account.displayName} className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          Ciudad
          <input name="city" defaultValue="Manta" className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          Área
          <select name="area" className="rounded-xl border border-ink/15 bg-white px-3 py-2">
            <option>Programación</option>
            <option>Data Science</option>
            <option>Inteligencia Artificial</option>
            <option>Ciberseguridad</option>
          </select>
        </label>
        <fieldset>
          <legend className="text-sm">Skills</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SKILL_OPTIONS.map((s) => (
              <label key={s} className="flex items-center gap-1 rounded-full bg-paper px-3 py-1 text-xs">
                <input type="checkbox" name="skills" value={s} />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-1 text-sm">
          Objetivo
          <select name="goal" className="rounded-xl border border-ink/15 bg-white px-3 py-2">
            <option>Quiero aprender</option>
            <option>Quiero conseguir empleo</option>
            <option>Quiero mentoría</option>
            <option>Quiero desarrollar proyectos</option>
            <option>Quiero contratar talento</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          GitHub
          <input name="github" placeholder="https://github.com/..." className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          LinkedIn
          <input name="linkedin" placeholder="https://linkedin.com/in/..." className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          Bio
          <textarea name="bio" rows={3} className="rounded-xl border border-ink/15 bg-white px-3 py-2" />
        </label>
        <fieldset>
          <legend className="text-sm">Si eres empresa: qué skills buscas</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SKILL_OPTIONS.map((s) => (
              <label key={s} className="flex items-center gap-1 rounded-full bg-paper px-3 py-1 text-xs">
                <input type="checkbox" name="lookingFor" value={s} />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
        <button className="mt-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white">
          Guardar y entrar a mi espacio
        </button>
      </form>
    </Container>
  );
}
