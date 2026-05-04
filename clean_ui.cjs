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
  { regex: /\brounded-2xl\b/g, replace: 'rounded-xl' },
  { regex: /\bborder-2 border-black dark:border-white\b/g, replace: 'border border-zinc-200/80 dark:border-zinc-800/80' },
  { regex: /\bborder-2 border-black\b/g, replace: 'border border-zinc-200/80 dark:border-zinc-800/80' },
  { regex: /\bborder-2 border-zinc-200 dark:border-zinc-800\b/g, replace: 'border border-zinc-200/80 dark:border-zinc-800/80' },
  { regex: /\bborder-2 border-zinc-200\b/g, replace: 'border border-zinc-200/80 dark:border-zinc-800/80' },
  { regex: /\bborder-2 border-dashed\b/g, replace: 'border border-dashed' },
  { regex: /\bborder-2\b/g, replace: 'border' },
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

console.log(`Cleaned UI utility classes in ${changedFiles} files.`);
