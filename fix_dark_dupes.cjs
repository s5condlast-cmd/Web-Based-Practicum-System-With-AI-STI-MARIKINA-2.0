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
  // Fix duplicate dark classes from automation (keep the LAST dark: variant)
  { regex: /dark:bg-zinc-950 dark:bg-white/g, replace: 'dark:bg-zinc-950' },
  { regex: /dark:bg-zinc-900 dark:bg-zinc-100/g, replace: 'dark:bg-zinc-900' },
  { regex: /dark:text-zinc-400 dark:text-zinc-500/g, replace: 'dark:text-zinc-400' },
  { regex: /dark:text-white dark:text-zinc-950/g, replace: 'dark:text-zinc-950' },
  { regex: /dark:bg-zinc-900\/50/g, replace: 'dark:bg-zinc-800/50' },
  
  // Fix structural inconsistencies  
  { regex: /border-4 border-dashed/g, replace: 'border border-dashed' },
  { regex: /rounded-3xl/g, replace: 'rounded-xl' },
  { regex: /font-black/g, replace: 'font-semibold' },
  { regex: /tracking-\[0\.2em\]/g, replace: 'tracking-wide' },
  { regex: /tracking-\[0\.15em\]/g, replace: 'tracking-wide' },
  { regex: /tracking-\[0\.1em\]/g, replace: 'tracking-wide' },
  { regex: /tracking-widest/g, replace: 'tracking-wide' },
  
  // Normalize text sizes - no more 8px or 9px text
  { regex: /text-\[8px\]/g, replace: 'text-[10px]' },
  { regex: /text-\[9px\]/g, replace: 'text-[10px]' },
  
  // Fix oversized upload areas
  { regex: /p-12 text-center/g, replace: 'p-8 text-center' },
  { regex: /p-10 text-center/g, replace: 'p-8 text-center' },
  { regex: /mb-8\"/g, replace: 'mb-4"' },
  { regex: /mb-6\"/g, replace: 'mb-3"' },
  
  // Normalize shadow-xl to shadow-sm
  { regex: /shadow-xl shadow-zinc-100/g, replace: 'shadow-sm' },
  { regex: /shadow-xl shadow-zinc-900\/10/g, replace: 'shadow-sm' },
  { regex: /shadow-xl shadow-zinc-900\/20/g, replace: 'shadow-sm' },
  
  // Fix py-8 on buttons (way too tall)
  { regex: /py-8 /g, replace: 'py-3 ' },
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
    console.log(`  Fixed: ${path.relative(__dirname, file)}`);
  }
}

console.log(`\nCleaned ${changedFiles} files.`);
