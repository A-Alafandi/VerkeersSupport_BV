import js from "@eslint/js";
import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

export default [
    // ignore files (replaces .eslintignore)
    { ignores: ["node_modules/**", "dist/**", ".next/**", "build/**", "test-results/**", "playwright-report/**"] },

    // make react version explicit to remove the warning
    { settings: { react: { version: "detect" } } },

    // base presets
    js.configs.recommended,
    reactPlugin.configs.flat.recommended,

    // app source (type-aware)
    {
        files: ["**/*.{ts,tsx}"],
        languageOptions: {
            parser: tsParser,
            parserOptions: {
                project: "./tsconfig.json",
                tsconfigRootDir: process.cwd(),
                ecmaVersion: "latest",
                sourceType: "module",
            },
            globals: { ...globals.browser, ...globals.node },
        },
        plugins: {
            "@typescript-eslint": tsPlugin,
            "react-hooks": reactHooks,
            react: reactPlugin,
        },
        rules: {
            "react/react-in-jsx-scope": "off",
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_"
                }
            ],
            "react/prop-types": "off",
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",
            "@typescript-eslint/no-empty-object-type": "warn",
            "@typescript-eslint/consistent-type-imports": [
                "warn",
                {
                    prefer: "type-imports"
                }
            ],
            // New rules for fetchpriority support
            "react/no-unknown-property": [
                "error",
                {
                    "ignore": ["fetchPriority", "fetchpriority"]
                }
            ],
            "@typescript-eslint/ban-ts-comment": [
                "warn",
                {
                    "ts-expect-error": "allow-with-description",
                    "ts-ignore": true
                }
            ],
            "no-undef": "off" // TypeScript handles this already
        },
    },

    // config/build scripts
    {
        files: ["vite.config.ts", "tailwind.config.ts", "eslint.config.js", "postcss.config.*", "server.js", "server/**/*.js", "**/*.cjs", "**/*.mjs"],
        languageOptions: {
            parserOptions: { project: null },
            globals: { ...globals.node },
        },
        plugins: {
            "@typescript-eslint": tsPlugin,
        },
        rules: {
            "@typescript-eslint/no-var-requires": "off",
            "@typescript-eslint/no-require-imports": "off",
            "react/react-in-jsx-scope": "off",
            "no-undef": "off"
        },
    }
];
