const fs = require('fs');
const path = require('path');

function removeEase(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      removeEase(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      // Remove ease: "easeOut" or ease: "easeOut", 
      const newContent = content.replace(/\s*ease:\s*"easeOut",?/g, '');
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent);
        console.log('Fixed', fullPath);
      }
    }
  }
}

removeEase('d:/portfolio/portfolio/src/components');
