import { describe, it, expect } from "vitest";
import { generateQuestions } from "./questions";

describe("generateQuestions", () => {
	it("10 soru ve 4 seçenek üretmeli", () => {
		const qs = generateQuestions("easy", 10);
		expect(qs).toHaveLength(10);
		for (const q of qs) {
			expect(q.choices).toHaveLength(4);
			expect(q.correctIndex).toBeGreaterThanOrEqual(0);
			expect(q.correctIndex).toBeLessThan(4);
		}
	});
});


