module.exports = {
  extends: ['next', 'next/core-web-vitals'],
  rules: {
    // Allow console usage during development, error in production
    'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
  },
};
