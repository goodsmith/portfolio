import pluginNext from "@next/eslint-plugin-next";
import { reactConfig } from "./react.js";
import { defineConfig } from "eslint/config";

/**
 * A custom ESLint configuration for libraries that use Next.js.
 * */
export const nextJsConfig = defineConfig(
  ...reactConfig,
  {
    plugins: {
      "@next/next": pluginNext,
    },
    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs["core-web-vitals"].rules,
    },
  },
);
