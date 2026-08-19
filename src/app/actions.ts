"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { courses } from "@/lib/data";
import { getLessons } from "@/lib/curriculum";
import {
  appendJobApplicant,
  emptyAccount,
  getJobById,
  getSessionAccount,
  pushNote,
  requireAccount,
  requireOnboarded,
  saveAccount,
} from "@/lib/account";
import type { Area, CommunityPost, HeroraAccount, MentorRequest, PostedJob, Role, SkillLevel } from "@/lib/types";

function str(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

export async function completeOnboarding(formData: FormData) {
  const { user, account } = await requireAccount();
  const role = (str(formData, "role") === "company" ? "company" : "talent") as Role;
  const next: HeroraAccount = {
    ...emptyAccount(account),
    role,
    onboarded: true,
    displayName:
      str(formData, "name") ||
      [user.firstName, user.lastName].filter(Boolean).join(" ") ||
      account.displayName,
    city: str(formData, "city") || "Manta",
    area: (str(formData, "area") as Area) || undefined,
    level: "Exploradora",
    skills: formData.getAll("skills").map(String).filter(Boolean),
    goal: str(formData, "goal") || undefined,
    github: str(formData, "github") || undefined,
    linkedin: str(formData, "linkedin") || undefined,
    bio: str(formData, "bio") || undefined,
    companyName: role === "company" ? str(formData, "name") : undefined,
    industry: str(formData, "industry") || undefined,
    need: str(formData, "need") || undefined,
    lookingFor: formData.getAll("lookingFor").map(String).filter(Boolean),
  };
  await saveAccount(next);
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function updateProfile(formData: FormData) {
  const { account } = await requireOnboarded();
  await saveAccount({
    ...account,
    displayName: str(formData, "name") || account.displayName,
    city: str(formData, "city") || account.city,
    area: (str(formData, "area") as Area) || account.area,
    level: (str(formData, "level") as SkillLevel) || account.level,
    skills: formData.getAll("skills").map(String).filter(Boolean),
    github: str(formData, "github") || account.github,
    linkedin: str(formData, "linkedin") || account.linkedin,
    bio: str(formData, "bio") || account.bio,
    availability: str(formData, "availability") || account.availability,
  });
  revalidatePath("/dashboard");
  redirect("/dashboard/perfil");
}

export async function enrollInCourse(slug: string) {
  const { account } = await requireOnboarded();
  if (!courses.some((c) => c.slug === slug)) return;
  if (account.enrolled[slug] === undefined) {
    await saveAccount(
      pushNote(
        { ...account, enrolled: { ...account.enrolled, [slug]: 0 } },
        {
          title: "Ruta activada",
          body: "Ya puedes avanzar módulo a módulo. El progreso queda en tu cuenta.",
          href: `/dashboard/aprender/${slug}`,
        },
      ),
    );
  }
  revalidatePath("/dashboard/aprender");
  redirect(`/dashboard/aprender/${slug}`);
}

export async function requestMentor(mentorSlug: string, mentorName: string, formData: FormData) {
  const { account } = await requireOnboarded();
  const message = str(formData, "message");
  if (!message) return;
  const req: MentorRequest = {
    mentorSlug,
    mentorName,
    message,
    at: new Date().toISOString(),
  };
  await saveAccount(
    pushNote(
      { ...account, mentorRequests: [req, ...account.mentorRequests] },
      {
        title: "Mentoría solicitada",
        body: `Tu pedido a ${mentorName} quedó registrado.`,
        href: "/dashboard/mentorias",
      },
    ),
  );
  revalidatePath("/mentoras");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/mentorias");
}

export async function completeNextModule(slug: string) {
  const { account } = await requireOnboarded();
  const lessons = getLessons(slug);
  if (lessons.length === 0) return;
  const current = account.enrolled[slug] ?? 0;
  const next = Math.min(lessons.length, current + 1);
  let updated = {
    ...account,
    enrolled: { ...account.enrolled, [slug]: next },
  };
  if (next >= lessons.length && current < lessons.length) {
    const title = courses.find((c) => c.slug === slug)?.title ?? "tu ruta";
    updated = pushNote(updated, {
      title: "Certificación lista",
      body: `Completaste ${title}. Descarga tu constancia.`,
      href: `/dashboard/certificaciones/${slug}`,
    });
  }
  await saveAccount(updated);
  revalidatePath(`/dashboard/aprender/${slug}`);
  revalidatePath("/dashboard/certificaciones");
}

export async function applyToJob(jobId: string, title: string, company: string) {
  const { user, account } = await requireOnboarded();
  if (account.role !== "talent") return;
  if (account.applications.some((a) => a.jobId === jobId)) return;
  await saveAccount(
    pushNote(
      {
        ...account,
        applications: [...account.applications, { jobId, title, company, at: new Date().toISOString() }],
      },
      {
        title: "Postulación enviada",
        body: `${title} · ${company}`,
        href: `/empleos/${jobId}`,
      },
    ),
  );
  const job = await getJobById(jobId);
  if (job?.companyUserId) {
    try {
      await appendJobApplicant(job.companyUserId, jobId, user.id);
    } catch {
      // la postulación de talento ya quedó guardada
    }
  }
  revalidatePath("/dashboard/empleos");
  revalidatePath("/dashboard/empresa");
  revalidatePath(`/empleos/${jobId}`);
}

export async function toggleSaveJob(jobId: string) {
  const { account } = await requireOnboarded();
  const saved = account.savedJobs.includes(jobId)
    ? account.savedJobs.filter((id) => id !== jobId)
    : [jobId, ...account.savedJobs];
  await saveAccount({ ...account, savedJobs: saved });
  revalidatePath("/dashboard/empleos");
}

export async function joinProject(slug: string) {
  const { account } = await requireOnboarded();
  if (account.joinedProjects.includes(slug)) return;
  await saveAccount(
    pushNote(
      { ...account, joinedProjects: [...account.joinedProjects, slug] },
      {
        title: "Proyecto en tu portafolio",
        body: "Ya figuras en el reto. Siguiente: entregar y documentar.",
        href: "/dashboard/proyectos",
      },
    ),
  );
  revalidatePath("/dashboard/proyectos");
  revalidatePath("/dashboard/perfil");
}

export async function publishJob(formData: FormData) {
  const { user, account } = await requireOnboarded();
  if (account.role !== "company") return;
  const job: PostedJob = {
    id: `live-${user.id.slice(-8)}-${Date.now()}`,
    title: str(formData, "title"),
    company: account.companyName || account.displayName,
    companyUserId: user.id,
    city: str(formData, "city") || account.city,
    modality: (str(formData, "modality") as PostedJob["modality"]) || "Híbrido",
    type: (str(formData, "type") as PostedJob["type"]) || "Junior",
    skills: formData.getAll("skills").map(String).filter(Boolean),
    area: (str(formData, "area") as Area) || "Programación",
    salary: str(formData, "salary") || "Según entrevista",
    description: str(formData, "description"),
    applicants: [],
  };
  if (!job.title || !job.description) return;
  await saveAccount(
    pushNote(
      { ...account, jobs: [job, ...account.jobs] },
      {
        title: "Vacante publicada",
        body: `${job.title} ya está en la bolsa HERORA.`,
        href: `/empleos/${job.id}`,
      },
    ),
  );
  revalidatePath("/empleos");
  revalidatePath("/dashboard/empresa");
  redirect("/dashboard/empresa");
}

export async function postCommunity(formData: FormData) {
  const { account } = await requireOnboarded();
  const body = str(formData, "body");
  if (!body) return;
  const post: CommunityPost = {
    id: `p-${Date.now()}`,
    body: body.slice(0, 500),
    at: new Date().toISOString(),
  };
  await saveAccount({ ...account, communityPosts: [post, ...account.communityPosts] });
  revalidatePath("/dashboard/comunidad");
}

export async function saveDiagnosis(formData: FormData) {
  const session = await getSessionAccount();
  const area = str(formData, "area") as Area;
  const goal = str(formData, "goal");
  const slug = str(formData, "slug");
  if (!session) {
    redirect(`/sign-up?redirect=/programas/${slug}`);
  }
  if (!session.account.onboarded) redirect("/onboarding");
  let next = { ...session.account, area, goal };
  if (slug && next.enrolled[slug] === undefined) {
    next = { ...next, enrolled: { ...next.enrolled, [slug]: 0 } };
  }
  await saveAccount(
    pushNote(next, {
      title: "Diagnóstico guardado",
      body: "Tu ruta recomendada quedó en el dashboard.",
      href: `/dashboard/aprender/${slug}`,
    }),
  );
  redirect(`/dashboard/aprender/${slug || "python-data"}`);
}

export async function markNotificationsRead() {
  const { account } = await requireOnboarded();
  await saveAccount({
    ...account,
    notifications: account.notifications.map((n) => ({ ...n, read: true })),
  });
  revalidatePath("/dashboard", "layout");
}

export async function currentRole() {
  const session = await getSessionAccount();
  return session?.account.role ?? null;
}
