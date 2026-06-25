module.exports = {
  testEnvironment: 'jsdom',
  collectCoverageFrom: [
    'js/custom.js'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'text-summary', 'lcov'],
  testMatch: ['**/tests/**/*.test.js'],
  moduleNameMapper: {
    '^jquery$': '<rootDir>/js/jquery.js'
  }
};
