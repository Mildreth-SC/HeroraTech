import { auth, clerkClient, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { courses, jobs as catalogJobs, talents as catalogTalents } from "./data";
import { getLessons } from "./curriculum";
import type { Area, HeroraAccount, Job, SkillLevel, Talent } from "./types";

export function emptyAccount(partial: Partial<HeroraAccount> = {}): HeroraAccount {
  return {
    role: "talent",
    onboarded: false,
    displayName: "",
    city: "Manta",
    skills: [],
    enrolled: {},
    applications: [],
    joinedProjects: [],
    mentorRequests: [],
    savedJobs: [],
    notifications: [],
    communityPosts: [],
    jobs: [],
    ...partial,
  };
}

export function completeness(account: HeroraAccount) {
  let n = 0;
  if (account.displayName) n += 20;
  if (account.city) n += 10;
  if (account.area || account.industry) n += 15;
  if (account.skills.length >= 2 || (account.lookingFor?.length ?? 0) >= 1) n += 20;
  if (account.github || account.linkedin || account.bio) n += 15;
  if (Object.keys(account.enrolled).length > 0 || account.jobs.length > 0) n += 10;
  if (account.applications.length > 0 || account.jobs.length > 0) n += 10;
  return Math.min(100, n);
}

function readAccount(meta: unknown, fallbackName: string): HeroraAccount {
  const raw = (meta ?? {}) as Partial<HeroraAccount>;
  return emptyAccount({
    ...raw,
    displayName: raw.displayName || fallbackName,
    skills: Array.isArray(raw.skills) ? raw.skills : [],
    enrolled: raw.enrolled ?? {},
    applications: raw.applications ?? [],
    joinedProjects: raw.joinedProjects ?? [],
    mentorRequests: raw.mentorRequests ?? [],
    savedJobs: Array.isArray(raw.savedJobs) ? raw.savedJobs : [],
    notifications: Array.isArray(raw.notifications) ? raw.notifications : [],
    communityPosts: Array.isArray(raw.communityPosts) ? raw.communityPosts : [],
    jobs: raw.jobs ?? [],
  });
}

export async function getSessionAccount() {
  try {
    const user = await currentUser();
    if (!user) return null;
    const name =
      [user.firstName, user.lastName].filter(Boolean).join(" ") ||
      user.primaryEmailAddress?.emailAddress ||
      "Usuaria HERORA";
    const account = readAccount(user.publicMetadata.herora, name);
    return { user, account };
  } catch {
    return null;
  }
}

export async function requireAccount() {
  const session = await getSessionAccount();
  if (!session) redirect("/sign-in");
  return session;
}

export async function requireOnboarded() {
  const session = await requireAccount();
  if (!session.account.onboarded) redirect("/onboarding");
  return session;
}

export async function saveAccount(next: HeroraAccount) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");
  const client = await clerkClient();
  await client.users.updateUserMetadata(userId, {
    publicMetadata: { herora: next },
  });
}

export async function listLiveJobs(): Promise<Job[]> {
  const posted: Job[] = [];
  try {
    const client = await clerkClient();
    const users = await client.users.getUserList({ limit: 100 });
    for (const user of users.data) {
      const account = readAccount(user.publicMetadata.herora, "");
      if (account.role !== "company") continue;
      for (const job of account.jobs) {
        posted.push({
          ...job,
          company: account.companyName || job.company,
          companyUserId: user.id,
        });
      }
    }
  } catch {
    // Clerk aún no responde: se muestran las vacantes de la plataforma.
  }
  const ids = new Set(posted.map((j) => j.id));
  return [...posted, ...catalogJobs.filter((j) => !ids.has(j.id))];
}

export async function getJobById(id: string) {
  const all = await listLiveJobs();
  return all.find((j) => j.id === id) ?? null;
}

export function courseProgress(account: HeroraAccount, slug: string) {
  return account.enrolled[slug] ?? 0;
}

export function modulePercent(account: HeroraAccount, slug: string) {
  const lessons = getLessons(slug);
  const total = lessons.length || courses.find((c) => c.slug === slug)?.modules.length || 0;
  if (total === 0) return 0;
  const done = courseProgress(account, slug);
  return Math.min(100, Math.round((done / total) * 100));
}

export async function listRegisteredTalent(): Promise<Talent[]> {
  try {
    const client = await clerkClient();
    const users = await client.users.getUserList({ limit: 100 });
    return users.data
      .map((user) => {
        const name =
          [user.firstName, user.lastName].filter(Boolean).join(" ") ||
          user.primaryEmailAddress?.emailAddress ||
          "Talento HERORA";
        const account = readAccount(user.publicMetadata.herora, name);
        if (!account.onboarded || account.role !== "talent") return null;
        const talent: Talent = {
          slug: user.id,
          name: account.displayName,
          role: account.area || "Talento",
          city: account.city,
          area: (account.area as Area) || "Programación",
          level: (account.level as SkillLevel) || "Exploradora",
          skills: account.skills,
          bio: account.bio || account.goal || "",
          github: account.github || "",
          linkedin: account.linkedin || "",
          score: completeness(account),
          availability: account.availability || "Por definir",
          projects: account.joinedProjects,
          certifications: Object.keys(account.enrolled),
        };
        return talent;
      })
      .filter((t): t is Talent => Boolean(t));
  } catch {
    return [];
  }
}

export async function listPublicTalent() {
  const live = await listRegisteredTalent();
  const liveNames = new Set(live.map((t) => t.name.toLowerCase()));
  const extras = catalogTalents.filter((t) => !liveNames.has(t.name.toLowerCase()));
  return { live, extras };
}

export function pushNote(
  account: HeroraAccount,
  note: { title: string; body: string; href: string },
): HeroraAccount {
  return {
    ...account,
    notifications: [
      {
        id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        at: new Date().toISOString(),
        read: false,
        ...note,
      },
      ...account.notifications,
    ].slice(0, 40),
  };
}

export async function appendJobApplicant(companyUserId: string, jobId: string, applicantUserId: string) {
  const client = await clerkClient();
  const user = await client.users.getUser(companyUserId);
  const account = readAccount(user.publicMetadata.herora, "");
  if (!account.jobs.some((j) => j.id === jobId)) return;
  const jobs = account.jobs.map((j) =>
    j.id === jobId && !j.applicants.includes(applicantUserId)
      ? { ...j, applicants: [...j.applicants, applicantUserId] }
      : j,
  );
  const next = pushNote(
    { ...account, jobs },
    {
      title: "Nueva postulación",
      body: "Alguien postuló a una de tus vacantes HERORA.",
      href: "/dashboard/empresa",
    },
  );
  await client.users.updateUserMetadata(companyUserId, {
    publicMetadata: { herora: next },
  });
}

export async function listCommunityFeed() {
  type Row = { id: string; author: string; body: string; at: string };
  const rows: Row[] = [];
  try {
    const client = await clerkClient();
    const users = await client.users.getUserList({ limit: 100 });
    for (const user of users.data) {
      const name =
        [user.firstName, user.lastName].filter(Boolean).join(" ") ||
        user.primaryEmailAddress?.emailAddress ||
        "HERORA";
      const account = readAccount(user.publicMetadata.herora, name);
      for (const post of account.communityPosts) {
        rows.push({
          id: post.id,
          author: account.displayName || name,
          body: post.body,
          at: post.at,
        });
      }
    }
  } catch {
    // sin Clerk: feed vacío
  }
  return rows.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 50);
}

