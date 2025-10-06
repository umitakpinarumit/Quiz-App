export type Difficulty = "easy" | "medium" | "hard";

export type Question = {
	id: string;
	text: string;
	choices: string[]; // length: 4
	correctIndex: number; // 0..3
};

export type QuestionsResponse = {
	difficulty: Difficulty;
	questions: Question[];
};


