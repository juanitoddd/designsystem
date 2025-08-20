const { designsystem } = require('@designsystem/json');
const fs = require('fs-extra');
const glob = require('glob');

module.exports = {
  // Use manageEntries because did not found a better place to generate json file
  managerEntries: function managerEntries(entry = [], options) {
    if (options.patternDocType == null) {
      throw new Error('patternDocType is required as an option');
    }
    
    const filesToParse = glob.sync(options.patternDocType, { ignore:'src/**/*.d.ts'});    
    const doc = designsystem(filesToParse, options.compilerOptions);    
    fs.ensureDirSync('node_modules/.cache/designsystem');
    fs.writeJsonSync('node_modules/.cache/designsystem/doc.json', doc);

    // fs.ensureDirSync('public');
    // fs.writeJsonSync('public/doc.json', doc);

    return entry;
  }
};