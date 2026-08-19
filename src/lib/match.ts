export function matchScore(talentSkills: string[], required: string[]) {
  if (required.length === 0) return 0;
  const set = new Set(talentSkills.map((s) => s.toLowerCase()));
  const hits = required.filter((s) => set.has(s.toLowerCase())).length;
  return Math.round((hits / required.length) * 100);
}

export function skillGaps(talentSkills: string[], required: string[]) {
  const set = new Set(talentSkills.map((s) => s.toLowerCase()));
  return required.filter((s) => !set.has(s.toLowerCase()));
}

export function skillHits(talentSkills: string[], required: string[]) {
  const set = new Set(talentSkills.map((s) => s.toLowerCase()));
  return required.filter((s) => set.has(s.toLowerCase()));
}

export function matchLabel(score: number) {
  if (score >= 90) return "Listo para entrevista";
  if (score >= 75) return "Muy alineada";
  if (score >= 50) return "Con un proyecto más";
  return "Ruta recomendada";
}
