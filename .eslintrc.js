module.exports = {
  extends: '@mate-academy/eslint-config',
  env: {
    jest: true
  },
  rules: {
  'no-proto': 0,
  'comma-dangle': 'off',
  'prettier/prettier': 'off',
  'function-paren-newline': 'off'
  },
  plugins: ['jest']
};
