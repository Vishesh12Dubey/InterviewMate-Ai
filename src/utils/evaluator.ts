import type {
  DimensionScores,
  GrammarCorrection,
  InterviewConfig,
  InterviewRecord,
  QuestionEvaluation,
  QuestionItem,
  VocabSuggestion,
} from '../types';
import { QUESTION_BANK } from '../data/mockData';

const FILLER_WORDS = [
  'basically',
  'actually',
  'um',
  'uh',
  'like',
  'literally',
  'kind of',
  'sort of',
  'you know',
  'super',
  'really really',
];

const WEAK_TO_STRONG: {
  weak: string;
  strong: string;
  category: VocabSuggestion['category'];
  example: string;
}[] = [
  {
    weak: 'make faster',
    strong: 'reduce p95 latency / optimize throughput',
    category: 'Technical Precision',
    example: 'Added caching to reduce p95 latency by 42%.',
  },
  {
    weak: 'very fast',
    strong: 'sub-millisecond / low-latency',
    category: 'Technical Precision',
    example: 'Redis enables low-latency distributed counter checks.',
  },
  {
    weak: 'fix the problem',
    strong: 'remediate the root cause',
    category: 'Impact Verb',
    example: 'We traced and remediated the root cause within five minutes.',
  },
  {
    weak: 'things',
    strong: 'components / trade-offs',
    category: 'Executive Tone',
    example: 'I evaluate core trade-offs before finalizing an architecture.',
  },
  {
    weak: 'got better',
    strong: 'achieved measurable improvement',
    category: 'Impact Verb',
    example: 'The pipeline achieved a 70% build-time reduction.',
  },
  {
    weak: 'huge table',
    strong: 'high-cardinality dataset',
    category: 'Technical Precision',
    example: 'Apply composite indexing on high-cardinality datasets.',
  },
  {
    weak: 'a bit',
    strong: 'marginally / noticeably',
    category: 'Executive Tone',
    example: 'Response clarity noticeably improves with a headline summary.',
  },
];

function clamp(n: number, min = 42, max = 97): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function formatOrdinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function selectQuestionsForConfig(config: InterviewConfig): QuestionItem[] {
  let pool =
    config.category === 'Mixed'
      ? [...QUESTION_BANK]
      : QUESTION_BANK.filter((q) => q.category === config.category);

  // Boost questions matching selected focus topics
  const prioritized = [...pool].sort((a, b) => {
    const aTopic = config.focusTopics.includes(a.topic) ? 1 : 0;
    const bTopic = config.focusTopics.includes(b.topic) ? 1 : 0;
    const aDiff = a.difficulty === config.difficulty ? 1 : 0;
    const bDiff = b.difficulty === config.difficulty ? 1 : 0;
    return bTopic * 2 + bDiff - (aTopic * 2 + aDiff);
  });

  // Top up from general pool if user requested more questions than category has
  if (prioritized.length < config.questionCount) {
    const ids = new Set(prioritized.map((q) => q.id));
    for (const q of QUESTION_BANK) {
      if (!ids.has(q.id)) {
        prioritized.push(q);
        ids.add(q.id);
      }
      if (prioritized.length >= config.questionCount) break;
    }
  }

  return prioritized.slice(0, config.questionCount);
}

export function evaluateAnswer(
  question: QuestionItem,
  rawAnswer: string,
  durationSeconds: number
): QuestionEvaluation {
  const answer = rawAnswer.trim() || '(Skipped — no answer provided.)';
  const lower = answer.toLowerCase();
  const words = answer.split(/\s+/).filter(Boolean);
  const wordCount = rawAnswer.trim() ? words.length : 0;

  if (wordCount === 0) {
    return {
      questionId: question.id,
      category: question.category,
      topic: question.topic,
      prompt: question.prompt,
      userAnswer: answer,
      wordCount: 0,
      durationSeconds,
      score: 40,
      dimensions: {
        technicalAccuracy: 38,
        communication: 40,
        grammar: 45,
        vocabulary: 40,
        structure: 38,
      },
      strengths: ['Attempted session pacing under live timer pressure'],
      missedConcepts: question.idealKeywords.slice(0, 3),
      aiFeedback:
        'This prompt was skipped. Try framing even a 2-sentence headline answer during interviews—structured partial reasoning earns significant credit.',
      fillerWordsFound: [],
      grammarCorrections: [],
      vocabSuggestions: [],
      improvedAnswerConcise: question.sampleDictation,
      improvedAnswerTechnical: question.modelAnswer,
      improvedAnswerExecutive: question.modelAnswer,
      coachReviewed: false,
    };
  }

  // Keyword coverage
  const matchedKeywords = question.idealKeywords.filter((kw) => lower.includes(kw.toLowerCase()));
  const missedKeywords = question.idealKeywords.filter((kw) => !lower.includes(kw.toLowerCase()));
  const keywordRatio = matchedKeywords.length / Math.max(1, Math.min(5, question.idealKeywords.length));

  // Filler words
  const fillerWordsFound: { word: string; count: number }[] = [];
  let totalFillers = 0;
  for (const fw of FILLER_WORDS) {
    const regex = new RegExp(`\\b${fw}\\b`, 'gi');
    const matches = answer.match(regex);
    if (matches && matches.length > 0) {
      fillerWordsFound.push({ word: fw, count: matches.length });
      totalFillers += matches.length;
    }
  }

  // Grammar heuristics
  const grammarCorrections: GrammarCorrection[] = [];
  if (/^[a-z]/.test(answer)) {
    grammarCorrections.push({
      id: `gc-${question.id}-cap`,
      original: answer.slice(0, Math.min(36, answer.length)),
      corrected: answer.charAt(0).toUpperCase() + answer.slice(1, Math.min(36, answer.length)),
      issueType: 'Grammar',
      explanation: 'Capitalize the opening sentence for polished written presentation.',
    });
  }
  if (/\bi\b/.test(answer) && answer.includes(' i ')) {
    grammarCorrections.push({
      id: `gc-${question.id}-pron`,
      original: '... i ...',
      corrected: '... I ...',
      issueType: 'Grammar',
      explanation: 'Always capitalize the first-person pronoun "I".',
    });
  }
  if (totalFillers > 0) {
    const topFiller = fillerWordsFound[0].word;
    grammarCorrections.push({
      id: `gc-${question.id}-filler`,
      original: `Uses "${topFiller}" (${fillerWordsFound[0].count}x)`,
      corrected: `Remove "${topFiller}" and pause briefly before stating your key point`,
      issueType: 'Filler Word',
      explanation: 'Trimming conversational fillers raises perceived executive confidence immediately.',
    });
  }
  if (!/[.!?]$/.test(answer)) {
    grammarCorrections.push({
      id: `gc-${question.id}-punct`,
      original: answer.slice(Math.max(0, answer.length - 28)),
      corrected: `${answer.slice(Math.max(0, answer.length - 28))}.`,
      issueType: 'Clarity',
      explanation: 'Close your final thought with clear punctuation and a crisp summary takeaway.',
    });
  }
  if (grammarCorrections.length === 0) {
    grammarCorrections.push({
      id: `gc-${question.id}-clean`,
      original: answer.slice(0, Math.min(54, answer.length)),
      corrected: 'Strong mechanics — consider tightening opening wording for executive brevity.',
      issueType: 'Tone',
      explanation: 'Your sentence grammar is clean; minor tightening elevates punchiness.',
    });
  }

  // Vocabulary suggestions
  const vocabSuggestions: VocabSuggestion[] = [];
  for (const item of WEAK_TO_STRONG) {
    if (lower.includes(item.weak)) {
      vocabSuggestions.push({
        id: `vs-${question.id}-${item.weak.replace(/\s+/g, '-')}`,
        weakPhrase: item.weak,
        strongPhrase: item.strong,
        category: item.category,
        example: item.example,
      });
    }
  }
  if (vocabSuggestions.length === 0) {
    vocabSuggestions.push(
      {
        id: `vs-${question.id}-default-1`,
        weakPhrase: 'good improvement',
        strongPhrase: 'quantified impact / measurable gain',
        category: 'Impact Verb',
        example: 'Frame every outcome around a measurable metric or trade-off.',
      },
      {
        id: `vs-${question.id}-default-2`,
        weakPhrase: 'worked on',
        strongPhrase: 'architected / spearheaded / engineered',
        category: 'Executive Tone',
        example: 'I engineered the caching layer to stabilize p99 latency.',
      }
    );
  }

  // Length & structure cues
  const hasSequencing = /\b(first|second|then|next|finally|because|therefore|result|outcome|impact|example)\b/i.test(
    answer
  );
  const lengthBonus = Math.min(18, Math.max(0, wordCount - 18) * 0.35);

  const technicalAccuracy = clamp(58 + keywordRatio * 28 + Math.min(8, lengthBonus * 0.5));
  const communication = clamp(62 + (hasSequencing ? 12 : 0) + lengthBonus * 0.6 - totalFillers * 3.5);
  const grammar = clamp(88 - grammarCorrections.filter((g) => g.issueType === 'Grammar' || g.issueType === 'Filler Word').length * 5);
  const vocabulary = clamp(64 + keywordRatio * 18 + (vocabSuggestions.length <= 1 ? 6 : 0) + (wordCount > 45 ? 6 : 0));
  const structure = clamp(60 + (hasSequencing ? 18 : 2) + (wordCount >= 35 ? 10 : 0));

  const dimensions: DimensionScores = {
    technicalAccuracy,
    communication,
    grammar,
    vocabulary,
    structure,
  };

  const score = clamp(
    technicalAccuracy * 0.3 +
      communication * 0.22 +
      grammar * 0.14 +
      vocabulary * 0.14 +
      structure * 0.2
  );

  const strengths: string[] = [];
  if (matchedKeywords.length > 0) {
    strengths.push(`Addressed key concepts: ${matchedKeywords.slice(0, 3).join(', ')}`);
  }
  if (hasSequencing) {
    strengths.push('Logical sequencing and clear transition signposts');
  }
  if (totalFillers === 0) {
    strengths.push('Clean delivery with zero distracting filler words');
  }
  if (strengths.length === 0) {
    strengths.push('Direct attempt with clear core intent and relevance');
  }

  return {
    questionId: question.id,
    category: question.category,
    topic: question.topic,
    prompt: question.prompt,
    userAnswer: answer,
    wordCount,
    durationSeconds,
    score,
    dimensions,
    strengths,
    missedConcepts: missedKeywords.slice(0, 3).map((k) => k.replace(/\b\w/g, (c) => c.toUpperCase())),
    aiFeedback:
      score >= 82
        ? `Strong ${question.topic} response with clear reasoning and solid concept coverage. ${missedKeywords.length ? `Adding a brief nod to ${missedKeywords[0]} would round out the edge cases.` : 'Keep this concise pace in live rounds.'}`
        : `Good foundation on ${question.topic}. Try opening with a one-sentence headline, incorporating domain terms like ${missedKeywords.slice(0, 2).join(' and ') || 'trade-offs'}, and ending with a measurable outcome.`,
    fillerWordsFound,
    grammarCorrections,
    vocabSuggestions,
    improvedAnswerConcise: question.sampleDictation,
    improvedAnswerTechnical: question.modelAnswer,
    improvedAnswerExecutive: `Headline: ${question.sampleDictation} ${question.modelAnswer.split('. ').slice(-1)[0]}`,
    coachReviewed: false,
  };
}

export function buildInterviewRecord(
  config: InterviewConfig,
  questions: QuestionItem[],
  answers: Record<string, string>,
  durations: Record<string, number>,
  totalSecondsUsed: number
): InterviewRecord {
  const evaluations = questions.map((q) =>
    evaluateAnswer(q, answers[q.id] ?? '', durations[q.id] ?? 60)
  );

  const avg = (fn: (e: QuestionEvaluation) => number) =>
    Math.round(evaluations.reduce((acc, e) => acc + fn(e), 0) / Math.max(1, evaluations.length));

  const dimensions: DimensionScores = {
    technicalAccuracy: avg((e) => e.dimensions.technicalAccuracy),
    communication: avg((e) => e.dimensions.communication),
    grammar: avg((e) => e.dimensions.grammar),
    vocabulary: avg((e) => e.dimensions.vocabulary),
    structure: avg((e) => e.dimensions.structure),
  };

  const overallScore = avg((e) => e.score);
  const verdict: InterviewRecord['verdict'] =
    overallScore >= 85
      ? 'Strong Placement Ready'
      : overallScore >= 75
        ? 'Placement Ready'
        : overallScore >= 65
          ? 'Promising Progress'
          : 'Needs Focused Practice';

  const percentile = clamp(Math.round((overallScore - 20) * 1.25), 25, 97);

  const topStrengths = Array.from(new Set(evaluations.flatMap((e) => e.strengths))).slice(0, 3);
  const sortedDims = Object.entries(dimensions).sort((a, b) => a[1] - b[1]);
  const labelMap: Record<string, string> = {
    technicalAccuracy: 'Deepen technical concept precision & edge-case coverage',
    communication: 'Tighten pacing and reduce hedging phrases during explanations',
    grammar: 'Maintain consistent tense and crisp sentence closures',
    vocabulary: 'Upgrade casual wording to high-impact engineering verbs',
    structure: 'Follow Headline → Evidence → Quantified Outcome on every prompt',
  };
  const focusAreas = sortedDims.slice(0, 3).map(([k]) => labelMap[k]);

  return {
    id: `int-${Date.now().toString().slice(-6)}`,
    title: config.title || `${config.category} Mock Interview`,
    date: new Date().toISOString().slice(0, 10),
    category: config.category,
    difficulty: config.difficulty,
    targetRole: config.targetRole,
    durationMinutes: config.durationMinutes,
    durationUsedMinutes: Math.max(1, Math.round(totalSecondsUsed / 60)),
    questionCount: questions.length,
    overallScore,
    percentile,
    verdict,
    dimensions,
    summary: `You completed ${questions.length} ${config.difficulty.toLowerCase()} ${config.category.toLowerCase()} prompts with an overall score of ${overallScore}%, placing you around the ${formatOrdinal(percentile)} percentile for ${config.targetRole} candidates. ${
      overallScore >= 80
        ? 'Your clarity and structured reasoning reflect strong interview readiness—focus next on polishing vocabulary precision and edge cases.'
        : 'Your core foundation is clear. Reviewing the AI-polished rewrites in Communication Coach and targeting your weakest rubric dimension will lift your score quickly.'
    }`,
    topStrengths,
    focusAreas,
    questions: evaluations,
  };
}
