const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else {
      if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
        results.push(fullPath);
      }
    }
  });
  return results;
}

const files = walk(srcDir);

// Mapping of dark classes to their light/dark responsive equivalents
const replacements = [
  { match: /(?<!dark:)bg-\[#030014\](\/[0-9]+)?/g, replace: (m, alpha) => `bg-slate-50${alpha || ''} dark:bg-[#030014]${alpha || ''}` },
  { match: /(?<!dark:)bg-\[#05001a\](\/[0-9]+)?/g, replace: (m, alpha) => `bg-white${alpha || ''} dark:bg-[#05001a]${alpha || ''}` },
  { match: /(?<!dark:)bg-\[#0a0026\](\/[0-9]+)?/g, replace: (m, alpha) => `bg-slate-100${alpha || ''} dark:bg-[#0a0026]${alpha || ''}` },
  
  // Replace text-white only if it's not preceded by dark: and not in a Button or Badge background context (heuristic: not adjacent to bg-violet, bg-red, etc., but regex is hard. We can just replace common text-white/50 etc)
  { match: /(?<!dark:)text-white\/[0-9]+/g, replace: (m) => {
      // transform text-white/80 to text-slate-700 dark:text-white/80
      const a = m.split('/')[1];
      const intensity = parseInt(a, 10);
      if(intensity >= 80) return `text-slate-800 dark:${m}`;
      if(intensity >= 50) return `text-slate-600 dark:${m}`;
      return `text-slate-400 dark:${m}`;
  }},
  
  // White borders
  { match: /(?<!dark:)border-white\/[0-9]+/g, replace: (m) => {
      const a = m.split('/')[1];
      const intensity = parseInt(a, 10);
      if(intensity > 15) return `border-slate-300 dark:${m}`;
      return `border-slate-200 dark:${m}`;
  }},

  // Semi-transparent backgrounds
  { match: /(?<!dark:)bg-white\/[0-9]+/g, replace: (m) => {
      const a = m.split('/')[1];
      const intensity = parseInt(a, 10);
      // bg-white/5 in light mode could be bg-slate-100, bg-white/10 could be bg-slate-200
      if(intensity <= 5) return `bg-slate-100/80 dark:${m}`;
      if(intensity <= 10) return `bg-slate-200/80 dark:${m}`;
      return `bg-slate-300/80 dark:${m}`;
  }},
];

// Specific edge case: text-white that represents the general body text shouldn't be touched everywhere without care.
// Let's replace 'text-slate-400' with 'text-slate-600 dark:text-slate-400'
replacements.push({
    match: /(?<!dark:)text-slate-400/g,
    replace: (m) => `text-slate-600 dark:text-slate-400`
});

let modifiedFiles = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;

  replacements.forEach(({match, replace}) => {
    content = content.replace(match, replace);
  });

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf-8');
    modifiedFiles++;
    console.log(`Modified: ${path.relative(srcDir, file)}`);
  }
});

console.log(`\nUpdated ${modifiedFiles} files.`);
