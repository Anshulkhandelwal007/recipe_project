module.exports = {
    testEnvironment: 'jsdom',
    roots: ['<rootDir>/MyProject'],
    testMatch: ['**/__tests__/**/*.test.js'],
    collectCoverageFrom: [
        'MyProject/js/**/*.js',
        '!MyProject/js/**/*.test.js',
    ],
};
