const fs = require('fs');
const path = require('path');

const publicDir = 'c:\\Users\\HP\\Desktop\\GEO\\dashboard\\src\\app\\(public)';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx')) results.push(file);
    }
  });
  return results;
}

const files = walk(publicDir);

let count = 0;
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  let originalContent = content;
  
  // Replace in title/metadata (usually "Title — Strata")
  content = content.replace(/title: '(.*?) — (.*?)'/g, "title: '$1 | $2'");
  
  // Other replacements based on context
  content = content.replace(/ — /g, ': ');
  content = content.replace(/—/g, ':');
  
  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf-8');
    count++;
    console.log(`Updated ${file}`);
  }
});

console.log(`Updated ${count} files.`);
