const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function walkSync(dir, filelist = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filepath = path.join(dir, file);
    if (fs.statSync(filepath).isDirectory()) {
      filelist = walkSync(filepath, filelist);
    } else if (filepath.endsWith('.tsx') || filepath.endsWith('.ts')) {
      filelist.push(filepath);
    }
  }
  return filelist;
}

const files = walkSync(srcDir);

const replacements = [
  // Backgrounds
  { regex: /bg-white(?!(\/|\w|\s*dark:))/g, replace: 'bg-white dark:bg-zinc-950' },
  { regex: /bg-zinc-50(?!(\/|\w|\s*dark:))/g, replace: 'bg-zinc-50 dark:bg-zinc-900' },
  { regex: /bg-zinc-100(?!(\/|\w|\s*dark:))/g, replace: 'bg-zinc-100 dark:bg-zinc-800' },
  { regex: /bg-zinc-900(?!(\/|\w|\s*dark:))/g, replace: 'bg-zinc-900 dark:bg-zinc-100' },
  { regex: /bg-zinc-950(?!(\/|\w|\s*dark:))/g, replace: 'bg-zinc-950 dark:bg-white' },
  { regex: /bg-black(?!(\/|\w|\s*dark:))/g, replace: 'bg-black dark:bg-white' },
  
  // Text Colors
  { regex: /text-zinc-950(?!(\/|\w|\s*dark:))/g, replace: 'text-zinc-950 dark:text-white' },
  { regex: /text-zinc-900(?!(\/|\w|\s*dark:))/g, replace: 'text-zinc-900 dark:text-zinc-100' },
  { regex: /text-black(?!(\/|\w|\s*dark:))/g, replace: 'text-black dark:text-white' },
  { regex: /text-zinc-700(?!(\/|\w|\s*dark:))/g, replace: 'text-zinc-700 dark:text-zinc-300' },
  { regex: /text-zinc-600(?!(\/|\w|\s*dark:))/g, replace: 'text-zinc-600 dark:text-zinc-400' },
  { regex: /text-zinc-500(?!(\/|\w|\s*dark:))/g, replace: 'text-zinc-500 dark:text-zinc-400' },
  { regex: /text-zinc-400(?!(\/|\w|\s*dark:))/g, replace: 'text-zinc-400 dark:text-zinc-500' },
  { regex: /text-white(?!(\/|\w|\s*dark:))/g, replace: 'text-white dark:text-zinc-950' }, // For buttons/badges where bg is black -> white

  // Borders
  { regex: /border-zinc-200(?!(\/|\w|\s*dark:))/g, replace: 'border-zinc-200 dark:border-zinc-800' },
  { regex: /border-zinc-300(?!(\/|\w|\s*dark:))/g, replace: 'border-zinc-300 dark:border-zinc-700' },
  { regex: /border-zinc-100(?!(\/|\w|\s*dark:))/g, replace: 'border-zinc-100 dark:border-zinc-800/50' },
  { regex: /border-zinc-950(?!(\/|\w|\s*dark:))/g, replace: 'border-zinc-950 dark:border-zinc-200' },
  { regex: /border-black(?!(\/|\w|\s*dark:))/g, replace: 'border-black dark:border-white' },
  
  // Hovers
  { regex: /hover:bg-zinc-50(?!(\/|\w|\s*dark:))/g, replace: 'hover:bg-zinc-50 dark:hover:bg-zinc-800' },
  { regex: /hover:bg-zinc-100(?!(\/|\w|\s*dark:))/g, replace: 'hover:bg-zinc-100 dark:hover:bg-zinc-700' },
  { regex: /hover:bg-zinc-800(?!(\/|\w|\s*dark:))/g, replace: 'hover:bg-zinc-800 dark:hover:bg-zinc-200' },
  { regex: /hover:text-zinc-900(?!(\/|\w|\s*dark:))/g, replace: 'hover:text-zinc-900 dark:hover:text-white' },
  { regex: /hover:text-zinc-950(?!(\/|\w|\s*dark:))/g, replace: 'hover:text-zinc-950 dark:hover:text-white' },
  
  // Specific alphas (like border-zinc-200/80)
  { regex: /border-zinc-200\/80(?!(\s*dark:))/g, replace: 'border-zinc-200/80 dark:border-zinc-800/80' },
  { regex: /bg-zinc-50\/50(?!(\s*dark:))/g, replace: 'bg-zinc-50/50 dark:bg-zinc-900/50' },
  { regex: /bg-zinc-50\/30(?!(\s*dark:))/g, replace: 'bg-zinc-50/30 dark:bg-zinc-900/30' },
];

let changedFiles = 0;
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  for (const { regex, replace } of replacements) {
    content = content.replace(regex, replace);
  }

  if (content !== original) {
    fs.writeFileSync(file, content);
    changedFiles++;
  }
}

console.log(`Updated ${changedFiles} files with dark mode classes.`);
