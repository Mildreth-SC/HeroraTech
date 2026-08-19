export type Role = "talent" | "company";

export type SkillLevel = "Exploradora" | "Junior" | "Intermedia" | "Avanzada";

export type Area =
  | "Programación"
  | "Data Science"
  | "Inteligencia Artificial"
  | "Ciberseguridad"
  | "Cloud"
  | "UX/UI"
  | "Career";

export type Talent = {
  slug: string;
  name: string;
  role: string;
  city: string;
  area: Area;
  level: SkillLevel;
  skills: string[];
  bio: string;
  github: string;
  linkedin: string;
  score: number;
  availability: string;
  projects: string[];
  certifications: string[];
};

export type Company = {
  slug: string;
  name: string;
  industry: string;
  city: string;
  lookingFor: string[];
  blurb: string;
};

export type Course = {
  slug: string;
  title: string;
  area: Area;
  weeks: number;
  modules: string[];
  summary: string;
};

export type LearningPath = {
  slug: string;
  title: string;
  area: Area;
  steps: string[];
  outcome: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  companyUserId?: string;
  city: string;
  modality: "Remoto" | "Híbrido" | "Presencial";
  type: "Pasantía" | "Junior" | "Freelance" | "Proyecto";
  skills: string[];
  area: Area;
  salary: string;
  description: string;
  responsibilities?: string[];
  requirements?: string[];
  niceToHave?: string[];
  benefits?: string[];
};

export type Project = {
  slug: string;
  title: string;
  partner: string;
  area: Area;
  summary: string;
  skills: string[];
  status: "Abierto" | "En curso" | "Completado";
  problem?: string;
  deliverables?: string[];
  duration?: string;
};

export type Mentor = {
  slug: string;
  name: string;
  title: string;
  years: number;
  area: Area;
  focus: string;
  bio?: string;
  topics?: string[];
};

export type MentorRequest = {
  mentorSlug: string;
  mentorName: string;
  message: string;
  at: string;
};

export type PostedJob = Job & { applicants: string[] };

export type Application = {
  jobId: string;
  title: string;
  company: string;
  at: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  href: string;
  at: string;
  read: boolean;
};

export type CommunityPost = {
  id: string;
  body: string;
  at: string;
};

export type HeroraAccount = {
  role: Role;
  onboarded: boolean;
  displayName: string;
  city: string;
  area?: Area;
  level?: SkillLevel;
  skills: string[];
  goal?: string;
  github?: string;
  linkedin?: string;
  bio?: string;
  availability?: string;
  enrolled: Record<string, number>;
  applications: Application[];
  joinedProjects: string[];
  mentorRequests: MentorRequest[];
  savedJobs: string[];
  notifications: NotificationItem[];
  communityPosts: CommunityPost[];
  companyName?: string;
  industry?: string;
  lookingFor?: string[];
  need?: string;
  jobs: PostedJob[];
};

export const SKILL_OPTIONS = [
  "Python",
  "SQL",
  "JavaScript",
  "TypeScript",
  "React",
  "Node",
  "Git",
  "Power BI",
  "Excel",
  "Machine Learning",
  "FastAPI",
  "Linux",
  "Networking",
  "AWS",
];
