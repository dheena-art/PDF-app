import { VivaEvaluation, VivaQuestion } from "@/types/labready";

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function evaluateDemoVivaAnswer(
  question: VivaQuestion,
  studentAnswer: string
): VivaEvaluation {
  const normalized = normalize(studentAnswer);
  const words = normalized.split(" ").filter(Boolean);

  const matched: string[] = [];
  const missing: string[] = [];

  for (const point of question.keyPoints) {
    const tokens = normalize(point).split(" ").filter((t) => t.length > 2);
    const hit =
      tokens.length > 0 &&
      tokens.some((token) => normalized.includes(token));
    if (hit) {
      matched.push(`Included key idea: "${point}"`);
    } else {
      missing.push(`Add explanation around: "${point}"`);
    }
  }

  const ratio =
    question.keyPoints.length > 0 ? matched.length / question.keyPoints.length : 0;

  let outcome: VivaEvaluation["outcome"] = "missed";
  if (words.length >= 4 && ratio >= 0.65) {
    outcome = "correct";
  } else if (words.length >= 4 && ratio >= 0.3) {
    outcome = "partial";
  }

  return {
    outcome,
    correctPoints:
      matched.length > 0
        ? matched
        : words.length > 0
          ? ["Attempted an explanation in your own words."]
          : [],
    missingPoints: missing,
    betterAnswer: question.modelAnswer,
    sourcePage: question.citation.pageNumber,
    sourceVerified: question.citation.verified,
    evaluatedAt: new Date().toISOString()
  };
}
