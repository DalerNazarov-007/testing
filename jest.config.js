const { createDefaultPreset } = require('ts-jest');

module.exports = {
  testEnvironment: 'node',
  transform: {
    ...createDefaultPreset().transform,
  },
  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/src/$1'
  },
};
