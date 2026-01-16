// Feedback types
export interface FeedbackError {
  type: "spelling" | "grammar" | "vocabulary" | "punctuation" | "capitalization" | "meaning";
  word?: string;
  suggestion?: string;
  explanation?: string;
}

export interface EvaluationResult {
  overallScore: number;
  errors: FeedbackError[];
  suggestedCorrection: string;
  explanationsVi: string[];
  tips: string[];
}

// Exercise types
export type SkillType = "IELTS" | "Paragraph";
export type LevelType = "Beginner" | "Intermediate" | "Advanced";
export type TaskType = "Task1" | "Task2" | "Email" | "Diary" | "Essay" | "Article" | "Story" | "Report";

// Dictionary types
export type PartOfSpeech = "Word" | "Noun phrase" | "Verb phrase" | "Adjective phrase" | "Adverbial phrase" | "Prepositional phrase" | "Phrasal verb";

export interface DictionaryEntryType {
  id: string;
  term: string;
  pos: PartOfSpeech;
  meaningVi: string;
  exampleEn: string;
  userSaved?: boolean;
}
