module.exports = {
  default: {
    requireModule: ['tsx/cjs'],
    require: ['features/**/*.ts'],
    format: ['progress', 'html:reports/cucumber-report.html'],
    publishQuiet: true
  }
};