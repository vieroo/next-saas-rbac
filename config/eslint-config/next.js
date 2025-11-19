/**@type {import('eslint').Linter.Config} */

module.exports = {
  extends: ["@rocketseat/eslint-config/next"],
  plugins: ["simple-import-sorte"],
  rules: {
    "simple-import-sort/imports": "error",
  },
};
