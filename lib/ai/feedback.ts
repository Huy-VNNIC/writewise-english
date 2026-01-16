import { EvaluationResult } from "../types";

export async function evaluateTranslation(
  viText: string,
  userAnswerEn: string,
  referenceEn?: string
): Promise<EvaluationResult> {
  // TODO: Implement AI evaluation using OpenAI/Anthropic API
  // For now, return mock data
  
  // Simple rule-based checks
  const errors: EvaluationResult["errors"] = [];
  
  // Check for common spelling errors (mock)
  if (userAnswerEn.toLowerCase().includes("specail")) {
    errors.push({
      type: "spelling",
      word: "specail",
      suggestion: "special",
      explanation: "Lỗi chính tả: 'specail' → 'special'"
    });
  }
  
  // Check capitalization
  if (!userAnswerEn.match(/^[A-Z]/)) {
    errors.push({
      type: "capitalization",
      explanation: "Câu cần bắt đầu bằng chữ cái viết hoa"
    });
  }
  
  // Calculate score (mock)
  const baseScore = 100;
  const scoreDeduction = errors.length * 5;
  const overallScore = Math.max(0, baseScore - scoreDeduction);
  
  const explanationsVi = errors.map(e => e.explanation || "");
  
  return {
    overallScore,
    errors,
    suggestedCorrection: referenceEn || userAnswerEn,
    explanationsVi,
    tips: ["Chú ý kiểm tra chính tả trước khi submit.", "Luôn viết hoa chữ cái đầu câu."]
  };
}
