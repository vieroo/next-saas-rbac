/**@type {import('eslint').Linter.Config} */

module.exports = {
  extends: ["@rocketseat/eslint-config/react"],
  plugins: ["simple-import-sorte"],
  rules: {
    "simple-import-sort/imports": "error",
  },
};
