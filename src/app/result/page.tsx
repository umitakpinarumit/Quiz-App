"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ResultPage() {
  const search = useSearchParams();
  const raw = search.get("score");
  const [score, setScore] = useState<number>(Number(raw ?? 0));

  useEffect(() => {
    if (raw == null) {
      const stored = sessionStorage.getItem("score");
      if (stored) setScore(Number(stored));
    } else {
      sessionStorage.setItem("score", String(score));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold">Skor: {score}</h1>
        <Link
          href="/introduce"
          className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Yeniden Başla
        </Link>
      </div>
    </div>
  );
}


