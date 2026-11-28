module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  // remotion-gemini is a separate, git-ignored sub-project with its own repo;
  // it is not part of this site's lint scope.
  ignorePatterns: ['dist', '.eslintrc.cjs', 'remotion-gemini'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
}
