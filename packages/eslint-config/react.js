import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import reactPlugin from "eslint-plugin-react";
import eslintConfigPrettier from "eslint-config-prettier";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import globals from "globals";
// import i18next from "eslint-plugin-i18next";

export const reactJsConfig = tseslint.config(
  {
    ignores: ["**/dist/", "**/src-tauri/target/"]
  },
  {
    ...reactPlugin.configs.flat.all,
    languageOptions: {
      ...reactPlugin.configs.flat.recommended.languageOptions,
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      "react/jsx-filename-extension": [1, { extensions: [".tsx", ".jsx"] }],
    },
  },
  {
    files: ["**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.node,
        ...globals.amd,
      },
    },
  },
  reactPlugin.configs.flat["jsx-runtime"],
  eslint.configs.recommended,
  tseslint.configs.recommended,
  eslintConfigPrettier,
  eslintPluginPrettierRecommended,
  // i18next.configs['flat/recommended'],
);
