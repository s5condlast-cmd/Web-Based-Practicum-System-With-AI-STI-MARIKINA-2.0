const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk(path.join(__dirname, 'src'));

const replacements = [
  [/orange-500/g, 'zinc-700'],
  [/orange-400/g, 'zinc-600'],
  [/orange-600/g, 'zinc-800'],
  [/orange-700/g, 'zinc-800'],
  [/orange-800/g, 'zinc-900'],
  [/orange-900/g, 'black'],
  [/orange-50/g, 'zinc-100'],
  [/orange-100/g, 'zinc-200'],
  [/orange-200/g, 'zinc-300'],
];

let changedCount = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  replacements.forEach(([regex, replacement]) => {
    content = content.replace(regex, replacement);
  });
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    changedCount++;
    console.log(`Updated ${file}`);
  }
});

console.log(`Modified ${changedCount} files.`);
