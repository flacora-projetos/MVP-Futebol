import * as fs from 'fs';
import * as path from 'path';

const filePath = 'src/components/sections/PlatformsSection.tsx';
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(
  /mainImage="https:\/\/loremflickr\.com\/1200\/800\/technology\?lock=7"/,
  'mainImage="https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200"'
);

content = content.replace(
  /mainImage="https:\/\/loremflickr\.com\/1200\/800\/technology\?lock=11"/,
  'mainImage="https://lh3.googleusercontent.com/d/1xi5yn25tYv5m4yMve1PMWFVLzyLfPS-e=w1200"'
);

fs.writeFileSync(filePath, content);
console.log('Fixed PlatformsSection');
