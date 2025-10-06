import type { Difficulty, Question } from "@/types/quiz";

export function getRangeByDifficulty(difficulty: Difficulty): { min: number; max: number } {
	if (difficulty === "easy") return { min: 1, max: 10 };
	if (difficulty === "medium") return { min: 10, max: 50 };
	return { min: 50, max: 100 };
}

export function randomInt(min: number, max: number): number {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shuffle<T>(arr: T[]): T[] {
	const copy = [...arr];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

export function generateQuestions(difficulty: Difficulty, count = 10): Question[] {
	const { min, max } = getRangeByDifficulty(difficulty);
	const questions: Question[] = [];
	for (let i = 0; i < count; i++) {
		const a = randomInt(min, max);
		const b = randomInt(min, max);
		const op = ["+", "-", "+", "+"][randomInt(0, 3)];
		const correct = op === "+" ? a + b : a - b;
		const text = `Soru ${i + 1}: ${a} ${op} ${b} = ?`;

		const distractors = new Set<number>();
		while (distractors.size < 3) {
			const delta = randomInt(1, Math.max(3, Math.floor((max - min) / 10)));
			const sign = Math.random() > 0.5 ? 1 : -1;
			const val = correct + sign * delta;
			if (val !== correct) distractors.add(val);
		}
		const choiceValues = shuffle([correct, ...Array.from(distractors)]);
		const correctIndex = choiceValues.indexOf(correct);

		questions.push({
			id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 8)}`,
			text,
			choices: choiceValues.map(String),
			correctIndex,
		});
	}
	return questions;
}


