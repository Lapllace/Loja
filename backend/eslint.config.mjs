// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['eslint.config.mjs', 'src/modules/auth/**', 'src/modules/brands/**', 'src/modules/carts/**', 'src/modules/categories/**', 'src/modules/delivery/**', 'src/modules/image-search/**', 'src/modules/notifications/**', 'src/modules/orders/**', 'src/modules/payments/**', 'src/modules/products/**', 'src/modules/shipping/**', 'src/modules/uploads/**', 'src/modules/users/**', 'test/**', 'src/modules/addresses/*.spec.ts', 'src/modules/addresses/dto/**'], // DIAGNOSTICO TEMPORARIO
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      "prettier/prettier": ["error", { endOfLine: "auto" }],
    },
  },
);
