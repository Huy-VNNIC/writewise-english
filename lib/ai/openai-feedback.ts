import OpenAI from "openai";
import { z } from "zod";
import { LevelType, TaskType } from "@prisma/client";

// Khởi tạo OpenAI client
const openai = new OpenAI();

// Schema cho kết quả đánh giá
export const EvaluationSchema = z.object({
  overallScore: z.number().min(0).max(100),
  accuracyPercent: z.number().min(0).max(100),
  suggestedCorrection: z.string(),
  errors: z.array(
    z.object({
      type: z.enum([
        "spelling",
        "grammar",
        "vocabulary",
        "punctuation",
        "capitalization",
        "meaning",
      ]),
      original: z.string(),
      suggestion: z.string().optional(),
      messageVi: z.string(),
    })
  ),
  explanationsVi: z.array(z.string()),
  tips: z.array(z.string()).max(3),
});

export type EvaluationResult = z.infer<typeof EvaluationSchema>;

// System prompt cho AI
const SYSTEM_PROMPT = `Bạn là giáo viên IELTS/Writing chuyên nghiệp. Nhiệm vụ của bạn là chấm bản dịch tiếng Anh của học sinh.

Yêu cầu:
1. Đánh giá chính xác về: spelling, grammar, vocabulary, punctuation, capitalization, meaning
2. Phản hồi bằng tiếng Việt, ngắn gọn và dễ hiểu
3. Luôn cung cấp suggestedCorrection - câu tiếng Anh đúng, tự nhiên
4. Điểm số phản ánh đúng chất lượng bản dịch
5. Tips hữu ích để cải thiện

Thang điểm:
- 90-100: Xuất sắc, gần như hoàn hảo
- 75-89: Tốt, có lỗi nhỏ
- 60-74: Khá, cần cải thiện một số điểm
- 40-59: Trung bình, nhiều lỗi
- 0-39: Yếu, cần học lại cơ bản`;

export async function evaluateWithOpenAI(
  viSentence: string,
  userAnswerEn: string,
  referenceEn?: string,
  level?: LevelType,
  taskType?: TaskType
): Promise<EvaluationResult> {
  try {
    const userMessage = JSON.stringify({
      viSentence,
      userAnswerEn,
      referenceEn: referenceEn ?? null,
      level: level ?? "BEGINNER",
      taskType: taskType ?? "TASK1",
      instructions: [
        "Đánh giá bản dịch của học sinh so với câu gốc tiếng Việt",
        "So sánh với referenceEn nếu có để đánh giá nghĩa",
        "Liệt kê tất cả lỗi theo type",
        "Luôn trả suggestedCorrection (câu tiếng Anh đúng nhất)",
        "Tips ngắn gọn, thực tế",
      ],
    });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "evaluation_result",
          strict: true,
          schema: {
            type: "object",
            properties: {
              overallScore: { type: "number" },
              accuracyPercent: { type: "number" },
              suggestedCorrection: { type: "string" },
              errors: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    type: {
                      type: "string",
                      enum: [
                        "spelling",
                        "grammar",
                        "vocabulary",
                        "punctuation",
                        "capitalization",
                        "meaning",
                      ],
                    },
                    original: { type: "string" },
                    suggestion: { type: "string" },
                    messageVi: { type: "string" },
                  },
                  required: ["type", "original", "messageVi"],
                  additionalProperties: false,
                },
              },
              explanationsVi: {
                type: "array",
                items: { type: "string" },
              },
              tips: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: [
              "overallScore",
              "accuracyPercent",
              "suggestedCorrection",
              "errors",
              "explanationsVi",
              "tips",
            ],
            additionalProperties: false,
          },
        },
      },
      temperature: 0.3,
      max_tokens: 1000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    const parsed = JSON.parse(content);
    return EvaluationSchema.parse(parsed);
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw error;
  }
}
