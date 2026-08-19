import { updateProfile } from "@/app/actions";
import { requireOnboarded } from "@/lib/account";

export default async function ConfiguracionPage() {
  const { account } = await requireOnboarded();

  return (
    <div>
      <h1 className="text-2xl font-semibold">Configuración</h1>
      <p className="mt-1 text-sm text-muted">Datos que usa el match y las empresas.</p>
      <form action={updateProfile} className="mt-6 grid max-w-xl gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <input type="hidden" name="name" value={account.displayName} />
        <label className="grid gap-1 text-sm">
          Ciudad
          <input name="city" defaultValue={account.city} className="rounded-xl border border-ink/15 px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          Disponibilidad
          <input
            name="availability"
            defaultValue={account.availability}
            placeholder="Inmediata · Remoto / Híbrido"
            className="rounded-xl border border-ink/15 px-3 py-2"
          />
        </label>
        <label className="grid gap-1 text-sm">
          GitHub
          <input name="github" defaultValue={account.github} className="rounded-xl border border-ink/15 px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          LinkedIn
          <input name="linkedin" defaultValue={account.linkedin} className="rounded-xl border border-ink/15 px-3 py-2" />
        </label>
        {account.skills.map((s) => (
          <input key={s} type="hidden" name="skills" value={s} />
        ))}
        <button className="w-fit rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white">Guardar</button>
      </form>
    </div>
  );
}
