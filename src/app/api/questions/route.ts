import { NextResponse } from "next/server";
import type { Difficulty, QuestionsResponse } from "@/types/quiz";
import { generateQuestions } from "@/lib/questions";

// Tüm üretim mantığı lib/questions.ts içinde tutulur

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);
	const diffParam = (searchParams.get("difficulty") || "easy").toLowerCase();
	const difficulty = ["easy", "medium", "hard"].includes(diffParam)
		? (diffParam as Difficulty)
		: ("easy" as Difficulty);

	const questions = generateQuestions(difficulty, 10);
	const body: QuestionsResponse = { difficulty, questions };
	return NextResponse.json(body);
}


