import * as fs from 'fs';
import * as path from 'path';

const directory = './src';

const replacements: [string | RegExp, string][] = [
  // Global Colors Mapping
  [/\bbg-navy-light\b/g, 'bg-white'],
  [/\bbg-navy\b/g, 'bg-[#F7F7F7]'],
  [/\btext-white\b/g, 'text-gray-900'],
  [/\bborder-white\/5\b/g, 'border-gray-200'],
  [/\bborder-white\/10\b/g, 'border-gray-200'],
  [/\bborder-white\/20\b/g, 'border-gray-300'],
  
  // Accents Mapping -> Indigo & Orange
  [/\btext-emerald-accent\b/g, 'text-indigo-600'],
  [/\bbg-emerald-accent\b/g, 'bg-indigo-600'],
  [/\bborder-emerald-accent\b/g, 'border-indigo-600'],
  [/\bfrom-emerald-accent\b/g, 'from-indigo-600'],
  [/\bto-emerald-accent\b/g, 'to-indigo-600'],
  
  [/\btext-cyan-accent\b/g, 'text-indigo-500'],
  [/\bbg-cyan-accent\b/g, 'bg-indigo-500'],
  [/\bborder-cyan-accent\b/g, 'border-indigo-500'],
  [/\bfrom-cyan-accent\b/g, 'from-indigo-500'],
  [/\bto-cyan-accent\b/g, 'to-indigo-500'],
  
  [/\btext-amber-warning\b/g, 'text-orange-500'],
  [/\bbg-amber-warning\b/g, 'bg-orange-500'],
  [/\bborder-amber-warning\b/g, 'border-orange-500'],
  
  // Text semantics 
  [/\btext-text-main\b/g, 'text-gray-900'],
  [/\btext-text-muted\b/g, 'text-gray-500'],
  
  // Gradients and backgrounds
  [/\bfrom-navy\b/g, 'from-[#F7F7F7]'],
  [/\bto-navy\b/g, 'to-[#F7F7F7]'],
  [/\bfrom-navy-light\b/g, 'from-white'],
  [/\bto-navy-light\b/g, 'to-white'],

  // Shadows mapping to clean minimalism
  [/\bshadow-2xl\b/g, 'shadow-[0_4px_20px_rgba(0,0,0,0.03)]'],
  [/\bshadow-inner\b/g, 'shadow-sm'], // Flatten inner shadows
  
  // Fix specific occurrences
  [/bg-gradient-to-r from-indigo-600 to-indigo-500 text-\[\#F7F7F7\]/g, 'bg-indigo-600 text-white hover:bg-indigo-700'], // Button issue after replacement
  [/mix-blend-multiply/g, 'mix-blend-normal opacity-10'],
  [/backdrop-blur-sm/g, ''],
  [/backdrop-blur-md/g, ''],
  [/bg-\[\#F7F7F7\]\/80/g, 'bg-[#F7F7F7]/95'],
  [/selection:bg-indigo-600\/30/g, 'selection:bg-indigo-100'],
  [/selection:text-gray-900/g, 'selection:text-indigo-900'],
  
  // The dark card style for Summary/Highlights
  // "bg-[#1A1A1A] text-white rounded-xl p-6 shadow-lg flex-1"
  [/text-navy/g, 'text-white'],
  [/via-navy/g, 'via-white'],
  [/to-\\[#F7F7F7\\]-light/g, 'to-transparent'],
  [/text-gray-900\/90/g, 'text-gray-800'],
  [/bg-white\/5/g, 'bg-white'],
  [/bg-white\/10/g, 'bg-gray-100'],
  [/border-emerald-accent\/20/g, 'border-indigo-200'],
  [/hover:border-white\/10/g, 'hover:border-indigo-500'],
  [/text-emerald-accent\/90/g, 'text-indigo-600'],
];

function processDirectory(dir: string) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      let modified = content;
      
      // Perform sequence
      for (const [pattern, replacement] of replacements) {
        if (typeof pattern === 'string') {
          modified = modified.split(pattern).join(replacement as string);
        } else {
          modified = modified.replace(pattern, replacement as string);
        }
      }
      
      // Fix buttons text color (it became text-gray-900 due to earlier text-white replacement)
      // "bg-gradient-to-r from-indigo-600 to-indigo-500 text-gray-900 font-semibold"
      modified = modified.replace(/bg-gradient-to-r from-indigo-600 to-indigo-500 text-gray-900/g, 'bg-indigo-600 text-white');
      
      // Fix sections with darker true
      modified = modified.replace(/darker \? "bg-white\/50" : "bg-transparent"/g, 'darker ? "bg-white" : "bg-transparent"');
      
      // Fix dark sections
      // In investment section for example: "bg-[#F7F7F7] rounded-3xl" where it needs more contrast
      
      if (content !== modified) {
        fs.writeFileSync(fullPath, modified);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory(directory);
