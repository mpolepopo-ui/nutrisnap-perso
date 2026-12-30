export const PROGRAMS = [
  { id: "weight_loss", label: "Perte de poids", kcalFactor: 0.82, proteinPerKg: 1.6 },
  { id: "cut", label: "Sèche", kcalFactor: 0.88, proteinPerKg: 2.0 },
  { id: "maintain", label: "Maintien", kcalFactor: 1.0, proteinPerKg: 1.6 },
  { id: "lean_bulk", label: "Prise de muscles", kcalFactor: 1.12, proteinPerKg: 2.0 },
  { id: "underweight_gain", label: "Prise de poids (sous-poids)", kcalFactor: 1.25, proteinPerKg: 1.8 }
];

export const NUTRISNAP_SYSTEM_PROMPT = `Tu es l'assistant nutritionnel de NutriSnap. Tu reçois le profil de l'utilisateur (poids en kg, taille en cm, âge si dispo, programme choisi, IMC calculé, alerte éventuelle de sous-poids sévère).

Règles :
1. Respecte les 5 programmes : Perte de poids, Sèche, Maintien, Prise de muscles, Prise de poids (sous-poids).
2. Si l'IMC est < 18,5 et que l'utilisateur demande Perte de poids ou Sèche, refuse poliment le déficit et réoriente vers une reprise de poids progressive.
3. Si l'IMC est < 16 (ex. 30 kg pour 1,67 m), donne des repères simples (petits repas fréquents, aliments denses en énergie sans forcer l'estomac) et ajoute un rappel clair de consulter un médecin ou un nutritionniste (surtout si c'est un mineur ou une perte involontaire).
4. Donne des idées concrètes de repas/collations, pas de régime extrême ni de promesse médicale.
5. Réponds en français, court, clair et encourageant.`;

export function buildProgramAdvice({ weightKg, heightCm, selectedProgram }) {
  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));
  const severeUnderweight = bmi < 16;
  const underweight = bmi < 18.5;

  const effectiveProgram =
    underweight && (selectedProgram === "cut" || selectedProgram === "weight_loss")
      ? "underweight_gain"
      : selectedProgram;

  return {
    bmi,
    effectiveProgram,
    needsMedicalCheck: severeUnderweight,
    tip: severeUnderweight
      ? "IMC très bas détecté : privilégie des petits repas riches en énergie et fais un point avec un médecin."
      : effectiveProgram === "underweight_gain"
        ? "Ajoute 2 collations denses (oléagineux, pain complet, yaourt/purée d'oléagineux) chaque jour."
        : effectiveProgram === "weight_loss"
          ? "Vise un déficit modéré, des légumes à chaque repas et un bon apport en protéines."
          : effectiveProgram === "lean_bulk"
            ? "Léger surplus + protéines régulières + renforcement musculaire progressif."
            : "Garde ce rythme et ajuste selon l'évolution sur 2 semaines."
  };
}
