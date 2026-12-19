// Verificador de segurança do código. Roda em `npm run seguranca`, antes de publicar.
// (O `oxlint` continua cuidando do estilo e dos hooks do React em `npm run lint`.)
import seguranca from 'eslint-plugin-security'
import globals from 'globals'

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  {
    files: ['src/**/*.{js,jsx}', 'scripts/*.mjs', 'vite.config.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { security: seguranca },
    rules: {
      ...seguranca.configs.recommended.rules,
      // dispara em qualquer lista[indice]; aqui os índices vêm do próprio site, não de quem digita
      'security/detect-object-injection': 'off',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-script-url': 'error',
    },
  },
  // ferramentas do próprio projeto: caminhos montados no código, não vêm de fora
  { files: ['scripts/*.mjs'], rules: { 'security/detect-non-literal-fs-filename': 'off' } },
]
