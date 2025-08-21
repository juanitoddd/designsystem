import { designsystem } from '@designsystem/json'
import fs from 'fs-extra'
import path from 'path'
import { glob } from 'glob'

// You can use presets to augment the Storybook configuration
// You rarely want to do this in addons,
// so often you want to delete this file and remove the reference to it in package.json#exports and package.json#bunder.nodeEntries
// Read more about presets at https://storybook.js.org/docs/addons/writing-presets

export const viteFinal = async (config: any) => {
  console.log("This addon is augmenting the Vite config");
  return config;
};

export const webpack = async (config: any) => {
  console.log("This addon is augmenting the Webpack config");
  return config;
};

export const managerEntries = (entry = [], options: any) => {
  if (options.patternDocType == null) {
    throw new Error('patternDocType is required as an option');
  }        
  const filesToParse = glob.sync(options.patternDocType, { ignore: ['*.d.ts', '**/node_modules/**'] });
  const doc = designsystem(filesToParse, options.compilerOptions);
  const outputDir = path.join(__dirname, '..', '/output')  
  fs.ensureDirSync(outputDir);
  fs.writeJsonSync(path.join(outputDir, 'doc.json'), doc);  
  return entry;
  // return [...entry, require.resolve('path-to-third-party-addon')];
};