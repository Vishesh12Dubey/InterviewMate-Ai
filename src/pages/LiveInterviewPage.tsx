import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Lightbulb,
  Mic,
  MicOff,
  Pause,
  Play,
  SkipForward,
  Sparkles,
  Volume2,
  X,
  CheckCircle2,
  Wand2,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { Badge, categoryBadgeVariant } from '../components/ui/Badge';
import { useApp } from '../context/AppContext';
import { buildInterviewRecord, selectQuestionsForConfig } from '../utils/evaluator';

declare global {
  interface Window {
    SpeechRecognition?: new () => {
      continuous: boolean;
      interimResults: boolean;
      lang: string;
      start: () => void;
      stop: () => void;
      onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
      onerror: (() => void) | null;
      onend: (() => void) | null;
    };
    webkitSpeechRecognition?: Window['SpeechRecognition'];
  }
}

export const LiveInterviewPage: React.FC = () => {
  const { interviewConfig, addInterviewRecord, addToast } = useApp();
  const navigate = useNavigate();

  const questions = useMemo(() => selectQuestionsForConfig(interviewConfig), [interviewConfig]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [durations, setDurations] = useState<Record<string, number>>({});
  const [questionElapsed, setQuestionElapsed] = useState(0);

  const [secondsLeft, setSecondsLeft] = useState(interviewConfig.durationMinutes * 60);
  const [paused, setPaused] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalStep, setEvalStep] = useState(0);
  const [exitModal, setExitModal] = useState(false);

  const recognitionRef = useRef<InstanceType<NonNullable<Window['SpeechRecognition']>> | null>(null);
  const dictationTimerRef = useRef<number | null>(null);

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentQuestion?.id] ?? '';
  const wordCount = currentAnswer.trim() ? currentAnswer.trim().split(/\s+/).length : 0;

  // Countdown timer
  useEffect(() => {
    if (paused || isEvaluating) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
      setQuestionElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, isEvaluating]);

  // Cleanup mic on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (dictationTimerRef.current) {
        window.clearInterval(dictationTimerRef.current);
      }
    };
  }, []);

  const stopRecording = () => {
    setIsRecording(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (dictationTimerRef.current) {
      window.clearInterval(dictationTimerRef.current);
      dictationTimerRef.current = null;
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = false;
        rec.lang = 'en-US';
        rec.onresult = (event) => {
          let appended = '';
          for (let i = 0; i < event.results.length; i++) {
            appended += event.results[i][0].transcript + ' ';
          }
          setAnswers((prev) => ({
            ...prev,
            [currentQuestion.id]: appended.trim(),
          }));
        };
        rec.onerror = () => {
          stopRecording();
          startSimulatedDictation();
        };
        rec.onend = () => {
          setIsRecording(false);
        };
        recognitionRef.current = rec;
        rec.start();
        setIsRecording(true);
        addToast({
          title: 'Listening via microphone',
          description: 'Speak naturally — your answer transcribes live.',
          variant: 'info',
        });
        return;
      } catch {
        // Fall through to simulated voice dictation
      }
    }
    startSimulatedDictation();
  };

  const startSimulatedDictation = () => {
    setIsRecording(true);
    addToast({
      title: 'Voice demo active',
      description: 'Streaming live transcript into your answer box.',
      variant: 'info',
    });
    const words = currentQuestion.sampleDictation.split(' ');
    let i = 0;
    const prefix = currentAnswer.trim() ? currentAnswer.trim() + ' ' : '';
    dictationTimerRef.current = window.setInterval(() => {
      i += 2;
      const chunk = words.slice(0, i).join(' ');
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: prefix + chunk }));
      if (i >= words.length) {
        stopRecording();
      }
    }, 180);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleFinishSession = (finalAnswers: Record<string, string>, finalDurations: Record<string, number>) => {
    stopRecording();
    setIsEvaluating(true);
    setEvalStep(0);

    const t1 = window.setTimeout(() => setEvalStep(1), 650);
    const t2 = window.setTimeout(() => setEvalStep(2), 1350);
    const t3 = window.setTimeout(() => {
      const used = interviewConfig.durationMinutes * 60 - secondsLeft;
      const record = buildInterviewRecord(interviewConfig, questions, finalAnswers, finalDurations, used);
      addInterviewRecord(record);
      navigate(`/result/${record.id}`);
    }, 2050);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  };

  const handleSubmitNext = (skip = false) => {
    stopRecording();
    const updatedDurations = { ...durations, [currentQuestion.id]: questionElapsed };
    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: skip ? '' : currentAnswer,
    };
    setDurations(updatedDurations);
    setAnswers(updatedAnswers);
    setShowHint(false);
    setQuestionElapsed(0);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      handleFinishSession(updatedAnswers, updatedDurations);
    }
  };

  const insertStarter = (text: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: prev[currentQuestion.id]?.trim()
        ? `${prev[currentQuestion.id].trim()} ${text}`
        : text,
    }));
  };

  const progressPct = ((currentIndex + 1) / questions.length) * 100;

  if (isEvaluating) {
    const steps = [
      'Scoring technical accuracy & concept coverage',
      'Checking grammar, filler words & vocabulary precision',
      'Generating personalized coach rewrites & placement verdict',
    ];
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
        <div className="saas-card w-full max-w-md rounded-3xl p-8 text-center">
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
            <span className="pulse-ring absolute inset-0 rounded-full bg-indigo-400/30" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl brand-gradient text-white shadow-lg shadow-indigo-500/30">
              <Sparkles className="h-8 w-8 animate-pulse" />
            </div>
          </div>
          <h2 className="mt-6 font-display text-2xl font-bold text-slate-900">
            Analyzing your interview…
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Maya is grading all {questions.length} responses across the 5-axis placement rubric.
          </p>
          <div className="mt-6 space-y-3 text-left">
            {steps.map((label, idx) => (
              <div
                key={label}
                className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                  idx <= evalStep
                    ? 'border-indigo-200 bg-indigo-50/70 text-indigo-800'
                    : 'border-slate-100 bg-slate-50 text-slate-400'
                }`}
              >
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    idx <= evalStep ? 'text-indigo-600' : 'text-slate-300'
                  }`}
                />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/dashboard" className="hidden sm:block">
              <Logo compact />
            </Link>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-slate-900">
                {interviewConfig.title}
              </p>
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="font-medium text-indigo-600">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span>·</span>
                <span>{interviewConfig.difficulty}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Timer */}
            <div
              className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-semibold tabular-nums ${
                secondsLeft < 120
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-slate-50 text-slate-800'
              }`}
            >
              <Clock className="h-4 w-4 text-indigo-600" />
              {formatTimer(secondsLeft)}
            </div>

            <button
              onClick={() => setPaused((p) => !p)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              title={paused ? 'Resume timer' : 'Pause timer'}
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setExitModal(true)}
              className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              End
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full brand-gradient transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Split Interview Studio */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:py-8">
        {/* Left: AI Interviewer & Question */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* AI Avatar Card */}
          <div className="saas-card overflow-hidden rounded-3xl p-6 text-center">
            <div className="relative mx-auto flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
              <span
                className={`pulse-ring absolute inset-0 rounded-full ${
                  isRecording ? 'bg-rose-400/25' : 'bg-indigo-400/25'
                }`}
              />
              <img
                src="/images/ai-interviewer.jpg"
                alt="Maya AI Interviewer"
                className={`relative h-32 w-32 rounded-full object-cover shadow-lg ring-4 transition sm:h-36 sm:w-36 ${
                  isRecording ? 'ring-rose-200' : 'ring-indigo-100'
                }`}
              />
              <span
                className={`absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-white shadow ${
                  isRecording ? 'bg-rose-500' : 'bg-indigo-600'
                }`}
              >
                {isRecording ? <Mic className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </span>
            </div>

            <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
              {interviewConfig.persona.split(' (')[0]}
            </h2>
            <p className="text-xs font-medium text-indigo-600">
              {isRecording ? 'Listening closely to your response…' : 'AI Interviewer · Ready'}
            </p>

            {/* Animated Audio Waveform */}
            <div className="mt-4 flex h-8 items-center justify-center gap-1">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className={`wave-bar w-1 rounded-full ${
                    isRecording ? 'bg-rose-500' : 'bg-indigo-500/75'
                  }`}
                  style={{
                    height: `${12 + ((i * 7) % 18)}px`,
                    animationDelay: `${i * 0.09}s`,
                    animationPlayState: paused ? 'paused' : 'running',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Current Question Card */}
          <div className="saas-card flex-1 rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant={categoryBadgeVariant(currentQuestion.category)}>
                  {currentQuestion.category}
                </Badge>
                <Badge variant="slate">{currentQuestion.topic}</Badge>
              </div>
              <span className="text-xs font-medium text-slate-400">
                {formatTimer(questionElapsed)} elapsed
              </span>
            </div>

            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
              {currentQuestion.prompt}
            </h3>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showHint ? 'Hide Coach Hint' : 'Need a quick hint?'}
              </button>
              {showHint && (
                <div className="mt-3 animate-fade-up rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3.5 text-xs leading-relaxed text-amber-900">
                  {currentQuestion.hint}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Answer Studio */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="saas-card flex flex-1 flex-col rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Your Response
                </h3>
                <p className="text-xs text-slate-500">
                  Speak using the mic or type clearly. Aim for 50–130 words with structure.
                </p>
              </div>
              <button
                type="button"
                onClick={() => insertStarter(currentQuestion.sampleDictation)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
              >
                <Wand2 className="h-3.5 w-3.5" />
                Auto-fill Sample
              </button>
            </div>

            {/* STAR / Structure Helper Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {currentQuestion.category === 'Behavioral'
                ? ['Situation:', 'Task:', 'Action:', 'Result (metric):'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => insertStarter(`${chip} `)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
                    >
                      + {chip}
                    </button>
                  ))
                : ['First,', 'Key trade-off:', 'To optimize,', 'Impact:'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => insertStarter(`${chip} `)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
                    >
                      + {chip}
                    </button>
                  ))}
            </div>

            {/* Text Area */}
            <textarea
              value={currentAnswer}
              onChange={(e) =>
                setAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))
              }
              placeholder="Start typing your answer here, or tap the microphone button below to dictate live…"
              className="mt-4 min-h-[250px] flex-1 resize-none rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />

            {/* Bottom Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleRecording}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    isRecording
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-500/25 hover:bg-rose-700'
                      : 'border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                  }`}
                >
                  {isRecording ? (
                    <>
                      <MicOff className="h-4 w-4" />
                      Stop Recording
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" />
                      Voice Answer
                    </>
                  )}
                </button>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {wordCount} words
                  {wordCount >= 45 && (
                    <span className="ml-1.5 text-emerald-600 font-semibold">· Great length</span>
                  )}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSubmitNext(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => handleSubmitNext(false)}
                  className="inline-flex items-center gap-2 rounded-xl brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:opacity-95"
                >
                  {currentIndex + 1 === questions.length ? 'Finish & Evaluate' : 'Submit & Next'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Question Stepper Pills */}
          <div className="saas-card flex items-center justify-between gap-2 rounded-2xl px-4 py-3">
            <span className="text-xs font-semibold text-slate-500">Progress</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {questions.map((q, idx) => {
                const answered = Boolean(answers[q.id]?.trim());
                const active = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
                      active
                        ? 'brand-gradient text-white shadow-xs'
                        : answered
                          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Exit Modal */}
      {exitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                End interview early?
              </h3>
              <button
                onClick={() => setExitModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              You can finish now and still generate an AI evaluation from the answers you have
              submitted so far, or return to the dashboard.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                onClick={() => {
                  setExitModal(false);
                  handleFinishSession(answers, durations);
                }}
                className="w-full rounded-xl brand-gradient py-2.5 text-xs font-semibold text-white"
              >
                Submit & See Evaluation
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Discard & Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
