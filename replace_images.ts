import * as fs from 'fs';
import * as path from 'path';

let lockCounter = 1;

function processDirectory(dir: string) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Replace all unsplash links with loremflickr links
      const modified = content.replace(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+[^\s"']*/g, () => {
        const theme = lockCounter % 3 === 0 ? 'sports' : (lockCounter % 2 === 0 ? 'soccer' : 'technology');
        const url = `https://loremflickr.com/1200/800/${theme}?lock=${lockCounter++}`;
        return url;
      });

      if (content !== modified) {
        fs.writeFileSync(fullPath, modified);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory('./src');
