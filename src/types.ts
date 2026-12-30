export type InterviewCategory = 'Technical' | 'HR' | 'Behavioral' | 'Mixed';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type InterviewMode = 'Voice + Text' | 'Text Only';

export interface UserSkill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  avatarUrl: string;
  university: string;
  degree: string;
  branch: string;
  graduationYear: string;
  cgpa: string;
  targetRole: string;
  experienceLevel: string;
  preferredCompanies: string[];
  skills: UserSkill[];
  resumeName: string;
  resumeScore: number;
  weeklyGoalHours: number;
  weeklyInterviewsGoal: number;
  linkedinUrl: string;
  githubUrl: string;
  onboarded: boolean;
  notificationsEnabled: boolean;
  aiVoiceEnabled: boolean;
  strictGrammarMode: boolean;
}

export interface InterviewConfig {
  title: string;
  category: InterviewCategory;
  focusTopics: string[];
  difficulty: DifficultyLevel;
  questionCount: number;
  durationMinutes: number;
  mode: InterviewMode;
  targetRole: string;
  persona: 'Maya (Senior Tech Lead)' | 'Arjun (HR Director)' | 'Elena (Engineering Manager)';
}

export interface QuestionItem {
  id: string;
  category: Exclude<InterviewCategory, 'Mixed'>;
  topic: string;
  difficulty: DifficultyLevel;
  prompt: string;
  hint: string;
  idealKeywords: string[];
  sampleDictation: string;
  modelAnswer: string;
}

export interface DimensionScores {
  technicalAccuracy: number;
  communication: number;
  grammar: number;
  vocabulary: number;
  structure: number;
}

export interface GrammarCorrection {
  id: string;
  original: string;
  corrected: string;
  issueType: 'Grammar' | 'Clarity' | 'Filler Word' | 'Tense' | 'Tone';
  explanation: string;
}

export interface VocabSuggestion {
  id: string;
  weakPhrase: string;
  strongPhrase: string;
  category: 'Technical Precision' | 'Impact Verb' | 'Executive Tone' | 'Transition';
  example: string;
}

export interface QuestionEvaluation {
  questionId: string;
  category: Exclude<InterviewCategory, 'Mixed'>;
  topic: string;
  prompt: string;
  userAnswer: string;
  wordCount: number;
  durationSeconds: number;
  score: number;
  dimensions: DimensionScores;
  strengths: string[];
  missedConcepts: string[];
  aiFeedback: string;
  fillerWordsFound: { word: string; count: number }[];
  grammarCorrections: GrammarCorrection[];
  vocabSuggestions: VocabSuggestion[];
  improvedAnswerConcise: string;
  improvedAnswerTechnical: string;
  improvedAnswerExecutive: string;
  coachReviewed?: boolean;
}

export interface InterviewRecord {
  id: string;
  title: string;
  date: string;
  category: InterviewCategory;
  difficulty: DifficultyLevel;
  targetRole: string;
  durationMinutes: number;
  durationUsedMinutes: number;
  questionCount: number;
  overallScore: number;
  percentile: number;
  verdict: 'Strong Placement Ready' | 'Placement Ready' | 'Promising Progress' | 'Needs Focused Practice';
  dimensions: DimensionScores;
  summary: string;
  topStrengths: string[];
  focusAreas: string[];
  questions: QuestionEvaluation[];
}

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  category: 'Technical' | 'Communication' | 'Behavioral' | 'System Design' | 'Grammar';
  estimatedMinutes: number;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  practiceConfig?: Partial<InterviewConfig>;
  resourceLabel?: string;
}

export interface RoadmapPhase {
  id: string;
  weekLabel: string;
  title: string;
  subtitle: string;
  targetOutcome: string;
  tasks: RoadmapTask[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'success' | 'info' | 'warning';
}
