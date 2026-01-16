import { LevelType, TaskType } from '@prisma/client';
import { evaluateWithOpenAI, EvaluationResult } from './openai-feedback';

// Re-export types
export type { EvaluationResult };

// Feedback types
export interface FeedbackError {
  type: "spelling" | "grammar" | "vocabulary" | "punctuation" | "capitalization" | "meaning";
  span?: { start: number; end: number };
  original: string;
  suggestion?: string;
  messageVi: string;
}

// Check if OpenAI API key is configured
const USE_OPENAI = !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "your-openai-api-key";

// Common spelling mistakes mapping
const commonMisspellings: Record<string, string> = {
  'specail': 'special',
  'becuase': 'because',
  'recieve': 'receive',
  'occured': 'occurred',
  'seperate': 'separate',
  'definately': 'definitely',
  'goverment': 'government',
  'enviroment': 'environment',
  'occurence': 'occurrence',
  'accomodate': 'accommodate',
  'adress': 'address',
  'calender': 'calendar',
  'collegue': 'colleague',
  'commitee': 'committee',
  'concious': 'conscious',
  'embarass': 'embarrass',
  'existance': 'existence',
  'foriegn': 'foreign',
  'gaurante': 'guarantee',
  'harrass': 'harass',
  'independant': 'independent',
  'knowlege': 'knowledge',
  'liason': 'liaison',
  'millenium': 'millennium',
  'neccessary': 'necessary',
  'occassion': 'occasion',
  'paralel': 'parallel',
  'persistant': 'persistent',
  'priviledge': 'privilege',
  'recomend': 'recommend',
  'refered': 'referred',
  'relevent': 'relevant',
  'rythm': 'rhythm',
  'similer': 'similar',
  'successfull': 'successful',
  'tommorow': 'tomorrow',
  'untill': 'until',
  'wierd': 'weird'
};

// Common grammar patterns to check
const grammarPatterns = [
  { pattern: /\ba\s+[aeiou]/gi, message: "Sử dụng 'an' trước từ bắt đầu bằng nguyên âm", suggestion: "an" },
  { pattern: /\ban\s+[bcdfghjklmnpqrstvwxyz]/gi, message: "Sử dụng 'a' trước từ bắt đầu bằng phụ âm", suggestion: "a" },
  { pattern: /\bhe\s+have\b/gi, message: "Với chủ ngữ ngôi ba số ít, dùng 'has'", suggestion: "he has" },
  { pattern: /\bshe\s+have\b/gi, message: "Với chủ ngữ ngôi ba số ít, dùng 'has'", suggestion: "she has" },
  { pattern: /\bit\s+have\b/gi, message: "Với chủ ngữ ngôi ba số ít, dùng 'has'", suggestion: "it has" },
  { pattern: /\bi\s+has\b/gi, message: "Với chủ ngữ 'I', dùng 'have'", suggestion: "I have" },
  { pattern: /\bthey\s+has\b/gi, message: "Với chủ ngữ số nhiều, dùng 'have'", suggestion: "they have" },
  { pattern: /\bwe\s+has\b/gi, message: "Với chủ ngữ số nhiều, dùng 'have'", suggestion: "we have" },
];

// Special capitalization rules
const capitalizedTerms = [
  'New Year\'s Eve', 'New Year', 'Christmas', 'Easter', 'Halloween',
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
  'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December',
  'English', 'French', 'Spanish', 'German', 'Chinese', 'Japanese', 'Vietnamese',
  'IELTS', 'USA', 'UK', 'EU'
];

export async function evaluateTranslation(
  viText: string,
  userAnswerEn: string,
  referenceEn?: string,
  level?: LevelType,
  taskType?: TaskType
): Promise<EvaluationResult> {
  // Use OpenAI if API key is configured
  if (USE_OPENAI) {
    try {
      return await evaluateWithOpenAI(viText, userAnswerEn, referenceEn, level, taskType);
    } catch (error) {
      console.error("OpenAI failed, falling back to rule-based:", error);
      // Fall through to rule-based evaluation
    }
  }

  // Rule-based fallback evaluation
  const errors: FeedbackError[] = [];
  const explanationsVi: string[] = [];
  const tips: string[] = [];
  
  const words = userAnswerEn.toLowerCase().split(/\s+/);
  let deductions = 0;

  // 1. Check spelling
  words.forEach((word, index) => {
    const cleanWord = word.replace(/[.,!?;:'"]/g, '');
    if (commonMisspellings[cleanWord]) {
      errors.push({
        type: "spelling",
        original: cleanWord,
        suggestion: commonMisspellings[cleanWord],
        messageVi: `Lỗi chính tả: '${cleanWord}' → '${commonMisspellings[cleanWord]}'`
      });
      deductions += 5;
    }
  });

  // 2. Check capitalization
  // First letter of sentence
  if (userAnswerEn.length > 0 && userAnswerEn[0] !== userAnswerEn[0].toUpperCase()) {
    errors.push({
      type: "capitalization",
      original: userAnswerEn[0],
      suggestion: userAnswerEn[0].toUpperCase(),
      messageVi: "Câu phải bắt đầu bằng chữ cái viết hoa"
    });
    deductions += 3;
  }

  // Check special terms
  capitalizedTerms.forEach(term => {
    const lowerTerm = term.toLowerCase();
    const lowerAnswer = userAnswerEn.toLowerCase();
    if (lowerAnswer.includes(lowerTerm) && !userAnswerEn.includes(term)) {
      errors.push({
        type: "capitalization",
        original: lowerTerm,
        suggestion: term,
        messageVi: `'${term}' cần được viết hoa đúng cách`
      });
      deductions += 3;
    }
  });

  // 3. Check punctuation
  const lastChar = userAnswerEn.trim().slice(-1);
  if (!['.', '!', '?'].includes(lastChar)) {
    errors.push({
      type: "punctuation",
      original: "",
      suggestion: ".",
      messageVi: "Câu cần kết thúc bằng dấu chấm câu (. ! ?)"
    });
    deductions += 2;
  }

  // 4. Check grammar patterns
  grammarPatterns.forEach(({ pattern, message, suggestion }) => {
    if (pattern.test(userAnswerEn)) {
      errors.push({
        type: "grammar",
        original: userAnswerEn.match(pattern)?.[0] || "",
        suggestion,
        messageVi: message
      });
      deductions += 5;
    }
  });

  // 5. Calculate similarity with reference (simple word overlap)
  let meaningScore = 70; // Base score
  if (referenceEn) {
    const refWords = new Set(referenceEn.toLowerCase().split(/\s+/).map(w => w.replace(/[.,!?;:'"]/g, '')));
    const answerWords = new Set(words.map(w => w.replace(/[.,!?;:'"]/g, '')));
    
    let matchCount = 0;
    answerWords.forEach(word => {
      if (refWords.has(word)) matchCount++;
    });
    
    const overlap = matchCount / Math.max(refWords.size, answerWords.size);
    meaningScore = Math.round(50 + (overlap * 50)); // 50-100 based on overlap
  }

  // 6. Calculate final score
  const baseScore = 100;
  const errorDeduction = Math.min(deductions, 40); // Cap deduction at 40
  const overallScore = Math.max(0, baseScore - errorDeduction);
  
  // Combine meaning and technical accuracy
  const accuracyPercent = Math.round((overallScore * 0.4) + (meaningScore * 0.6));

  // Generate explanations
  if (errors.length > 0) {
    errors.forEach(e => {
      if (!explanationsVi.includes(e.messageVi)) {
        explanationsVi.push(e.messageVi);
      }
    });
  }

  // Generate tips based on error types
  const errorTypes = new Set(errors.map(e => e.type));
  if (errorTypes.has('spelling')) {
    tips.push('Kiểm tra kỹ chính tả trước khi submit. Có thể dùng spell checker.');
  }
  if (errorTypes.has('capitalization')) {
    tips.push('Chú ý viết hoa: đầu câu, tên riêng, tên ngày/tháng, quốc tịch.');
  }
  if (errorTypes.has('grammar')) {
    tips.push('Ôn lại quy tắc chia động từ theo ngôi và số.');
  }
  if (errorTypes.has('punctuation')) {
    tips.push('Luôn kết thúc câu bằng dấu chấm câu phù hợp.');
  }
  if (tips.length === 0) {
    tips.push('Tuyệt vời! Tiếp tục duy trì phong độ này nhé!');
  }

  // Generate suggested correction
  let suggestedCorrection = referenceEn || userAnswerEn;
  
  // Apply basic corrections to user's answer
  let corrected = userAnswerEn;
  if (corrected.length > 0) {
    corrected = corrected[0].toUpperCase() + corrected.slice(1);
  }
  if (!['.', '!', '?'].includes(corrected.trim().slice(-1))) {
    corrected = corrected.trim() + '.';
  }
  
  // If we have reference, show it as suggestion
  if (referenceEn) {
    suggestedCorrection = referenceEn;
  } else {
    suggestedCorrection = corrected;
  }

  // Generate friendly comment
  let comment = '';
  if (accuracyPercent >= 90) {
    comment = 'Xuất sắc! Bản dịch của bạn rất chính xác và tự nhiên. 🌟';
  } else if (accuracyPercent >= 75) {
    comment = 'Tốt lắm! Bản dịch của bạn khá chính xác, chỉ cần chú ý một vài chi tiết nhỏ. 👍';
  } else if (accuracyPercent >= 60) {
    comment = 'Bản dịch của bạn đã truyền đạt được ý chính. Hãy chú ý đến các lỗi được chỉ ra để cải thiện. 📝';
  } else {
    comment = 'Cần cố gắng hơn! Hãy đọc kỹ feedback và thử lại nhé. 💪';
  }
  explanationsVi.push(comment);

  return {
    overallScore,
    accuracyPercent,
    suggestedCorrection,
    errors,
    explanationsVi,
    tips
  };
}
