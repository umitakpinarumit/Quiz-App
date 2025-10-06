import { defineConfig } from "vitest/config";

export default defineConfig({
	// Vite config
	css: {
		// PostCSS'i testlerde yükleme
		postcss: null,
	},
	// Vitest config
	test: {
		globals: true,
		environment: "node",
	},
});


