// .eslintrc.cjs
const { FlatCompat } = require("@eslint/eslintrc");
const pluginTS = require("@typescript-eslint/eslint-plugin");
const parserTS = require("@typescript-eslint/parser");
const pluginImport = require("eslint-plugin-import");
const pluginA11y = require("eslint-plugin-jsx-a11y");
const pluginPrettier = require("eslint-plugin-prettier");
const pluginReact = require("eslint-plugin-react");
const pluginReactHooks = require("eslint-plugin-react-hooks");
const pluginUnusedImports = require("eslint-plugin-unused-imports");

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

module.exports = [
  // Ignorar pastas
  { ignores: ["node_modules/**", ".next/**", "out/**"] },

  // Configurações base
  ...compat.extends(
    "next/core-web-vitals",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:jsx-a11y/recommended",
    "plugin:import/recommended",
    "plugin:import/typescript",
    "plugin:prettier/recommended",
  ),

  // Regras globais
  {
    rules: {
      "linebreak-style": "off", // <- Remove Delete CR em todos os arquivos
    },
  },

  // TypeScript
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: parserTS,
      parserOptions: { project: "./tsconfig.json" },
    },
    plugins: {
      "@typescript-eslint": pluginTS,
      "unused-imports": pluginUnusedImports,
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "unused-imports/no-unused-imports": "warn",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],
    },
  },

  // React e Hooks
  {
    files: ["**/*.tsx"],
    plugins: { react: pluginReact, "react-hooks": pluginReactHooks },
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },

  // Import order
  {
    plugins: { import: pluginImport },
    rules: {
      "import/order": [
        "warn",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
          ],
          pathGroups: [
            { pattern: "react", group: "external", position: "before" },
          ],
          pathGroupsExcludedImportTypes: ["react"],
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
    },
  },

  // Acessibilidade
  { plugins: { "jsx-a11y": pluginA11y } },

  // Prettier
  {
    plugins: { prettier: pluginPrettier },
    rules: { "prettier/prettier": "warn" },
  },
];
