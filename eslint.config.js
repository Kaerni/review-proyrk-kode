import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: { console: "readonly", process: "readonly" },
    },
    rules: {
      eqeqeq: "warn",
      "no-var": "warn",
      "prefer-const": "warn",
      curly: "warn",
      complexity: ["warn", 10],
      "max-lines-per-function": ["warn", 50],
      "max-len": ["warn", 120],
      "no-magic-numbers": ["warn", { ignore: [-1, 0, 1, 2] }],
      "id-length": ["warn", { min: 2, exceptions: ["i"] }],
    },
  },
];
