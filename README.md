# HERORA TECH

Plataforma Next.js del ecosistema HERORA TECH: formación, proyectos, matching y empleo para talento femenino en tecnología. Nace en Manta, Ecuador.

**She Learns. She Builds. She Leads.**

## Qué hace el producto

Una mujer o una empresa crea cuenta (Clerk), completa su perfil y usa la plataforma de verdad:

- Inscripción a rutas y avance módulo a módulo (se guarda en la cuenta)
- Postulación a vacantes
- Unión a proyectos
- Matching con las skills del perfil
- Las empresas publican vacantes que aparecen en la bolsa de empleo
- El talento registrado aparece en el pool para empresas

## Cómo verla

```bash
cd C:\Users\guano\Documents\herora-tech
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

1. Pulsa **Únete** y crea una cuenta
2. Completa el onboarding
3. Entra a **Mi espacio**

Clerk está en modo keyless en desarrollo. En la terminal aparece un enlace para **reclamar las keys** y usarlas en producción (Vercel).

## Supabase (opcional, persistencia extra)

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. SQL Editor → ejecuta `supabase/schema.sql`
3. Copia URL y keys a `.env.local` (ver `.env.example`)

Repo: [github.com/Mildreth-SC/HeroraTech](https://github.com/Mildreth-SC/HeroraTech)

## Subir a Vercel

Conecta el repo en [vercel.com/new](https://vercel.com/new) o:

```bash
npx vercel
```

En Vercel → Settings → Environment Variables pega las keys de Clerk (tras reclamar la app) y, si aplica, Supabase.
