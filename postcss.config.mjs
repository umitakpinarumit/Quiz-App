const isTest = !!process.env.VITEST;

export default {
	plugins: isTest ? {} : {
		"@tailwindcss/postcss": {},
	},
};
