import * as fs from 'fs';
import * as path from 'path';

// Known working images
const workingImages = [
  "https://images.unsplash.com/photo-1518605368461-1e1e114a589e?q=80&w=2500", // soccer field
  "https://images.unsplash.com/photo-1543269664-56d74c6328ae?q=80&w=1200", // people
  "https://images.unsplash.com/photo-1508344928928-7137b29de216?q=80&w=2000", // soccer field landscape
  "https://images.unsplash.com/photo-1431631927486-66062f68c558?q=80&w=1000", // soccer game
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200", // tech data
  "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800", // running
  "https://images.unsplash.com/photo-1510566337590-2fc1f21100ce?q=80&w=1200", // soccer ball
  "https://images.unsplash.com/photo-1574629810360-7efbb9274e58?q=80&w=800", // soccer kids
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=800", // stadium
  "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2000", // programming
  "https://images.unsplash.com/photo-1606228281437-dd22c7ebd014?q=80&w=1200", // desk
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000" // retro tech
];

let counter = 0;

function processDirectory(dir: string) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = content;
      
      // We will blindly replace all unsplash links with ones we know should work (from the list above in round-robin)
      modified = modified.replace(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+[^"'\s]*/g, () => {
        const nextImage = workingImages[counter % workingImages.length];
        counter++;
        return nextImage;
      });

      if (content !== modified) {
        fs.writeFileSync(fullPath, modified);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory('./src');
