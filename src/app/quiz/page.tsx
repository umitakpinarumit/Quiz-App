"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Difficulty, Question } from "@/types/quiz";

type QuestionViewProps = {
  question: Question;
  currentIndex: number;
  total: number;
  timeLeft: number;
  onAnswer: (choiceIndex: number | null) => void;
};

function QuestionView({ question, currentIndex, total, timeLeft, onAnswer }: QuestionViewProps) {
  return (
    <div className="max-w-xl w-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Soru {currentIndex + 1} / {total}</span>
        <span className="text-sm font-semibold">Süre: {timeLeft}s</span>
      </div>
      <h2 className="text-xl font-semibold">{question.text}</h2>
      <div className="grid grid-cols-1 gap-3">
        {question.choices.map((c, idx) => (
          <button
            key={idx}
            className="rounded-md border px-4 py-2 text-left hover:bg-gray-50 data-[state=correct]:bg-green-100 data-[state=wrong]:bg-red-100"
            onClick={() => onAnswer(idx)}
            aria-label={`Seçenek ${idx + 1}`}
            aria-pressed="false"
            data-testid={`choice-${idx}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function QuizPage() {
  const router = useRouter();
  const search = useSearchParams();
  const difficulty = (search.get("difficulty") ?? "easy") as Difficulty;
  const category = (search.get("category") ?? "Matematik") as string;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [locked, setLocked] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const total = 10;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetch(`/api/questions?difficulty=${difficulty}&category=${category}`);
      const data = await res.json();
      if (!cancelled) setQuestions(data.questions);
    })();
    return () => {
      cancelled = true;
    };
  }, [difficulty, category]);

  // sayaç
  useEffect(() => {
    if (questions.length === 0) return;
    if (current >= total) return;

    setTimeLeft(30);
    setLocked(false);
    setSelected(null);
    const interval = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [questions, current]);

  useEffect(() => {
    if (timeLeft === 0 && current < total) {
      handleAnswer(null); // süre doldu → boş geç
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const handleAnswer = (choiceIndex: number | null) => {
    const q = questions[current];
    if (locked) return;
    setLocked(true);
    setSelected(choiceIndex);
    if (choiceIndex !== null && q && choiceIndex === q.correctIndex) {
      setScore((s) => s + 10);
    }
    // kısa bir gecikme ile sonraki soruya geç
    setTimeout(() => setCurrent((i) => i + 1), 600);
  };

  useEffect(() => {
    if (current === total && questions.length > 0) {
      try { sessionStorage.setItem("score", String(score)); } catch {}
      router.push(`/result?score=${score}`);
    }
  }, [current, total, questions.length, router, score]);

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <p>Yükleniyor...</p>
      </div>
    );
  }

  if (current >= total) {
    return null; // yönlendirme yapılıyor
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full flex flex-col gap-4">
        {/* Progress bar */}
        <div className="h-2 w-full bg-gray-200 rounded">
          <div
            className="h-2 bg-blue-600 rounded"
            style={{ width: `${(timeLeft / 30) * 100}%`, transition: "width 1s linear" }}
            aria-label="Kalan süre"
          />
        </div>
        <div className="mt-2" />
        {/* Question */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Soru {current + 1} / {total}</span>
          <span className="text-sm font-semibold">Süre: {timeLeft}s</span>
        </div>
        <h2 className="text-xl font-semibold">{questions[current].text}</h2>
        <div className="grid grid-cols-1 gap-3">
          {questions[current].choices.map((c, idx) => {
            const state = selected === null ? undefined : (idx === questions[current].correctIndex ? "correct" : (selected === idx ? "wrong" : undefined));
            return (
              <button
                key={idx}
                className="rounded-md border px-4 py-2 text-left hover:bg-gray-50 data-[state=correct]:bg-green-100 data-[state=wrong]:bg-red-100"
                onClick={() => handleAnswer(idx)}
                disabled={locked}
                data-state={state}
                aria-label={`Seçenek ${idx + 1}`}
                aria-pressed={selected === idx}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}



