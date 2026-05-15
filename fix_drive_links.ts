import * as fs from 'fs';
import * as path from 'path';

function fixFile(filePath: string, replacements: [RegExp, string][]) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    for (const [regex, replacement] of replacements) {
      content = content.replace(regex, replacement);
    }
    fs.writeFileSync(filePath, content);
    console.log('Fixed', filePath);
  } catch(e) {
    console.error('Error fixing', filePath, e);
  }
}

fixFile('./src/components/sections/HeroSection.tsx', [
  [/https:\/\/drive\.google\.com\/uc\?export=view&id=11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm/g, 'https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200']
]);

fixFile('./src/components/sections/ObjectivesSection.tsx', [
  [/https:\/\/drive\.google\.com\/uc\?export=view&id=11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm/g, 'https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200']
]);

fixFile('./src/components/sections/PlatformsSection.tsx', [
  [/https:\/\/drive\.google\.com\/uc\?export=view&id=11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm/g, 'https://lh3.googleusercontent.com/d/11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm=w1200'],
  [/https:\/\/drive\.google\.com\/uc\?export=view&id=1yoA0[^\s"']*/gi, 'https://lh3.googleusercontent.com/d/1YOytQm3u2Eerly4nStHdtLGJBMpRHFYo=w1200'], // wait, I might just replace the literal exact ones
  [/https:\/\/drive\.google\.com\/uc\?export=view&id=1YOytQm3u2Eerly4nStHdtLGJBMpRHFYo/g, 'https://lh3.googleusercontent.com/d/1YOytQm3u2Eerly4nStHdtLGJBMpRHFYo=w800'],
  [/https:\/\/drive\.google\.com\/uc\?export=view&id=1i0AhQcm_yn2HqXeungPPqpj0cM2gwWW5/g, 'https://lh3.googleusercontent.com/d/1i0AhQcm_yn2HqXeungPPqpj0cM2gwWW5=w800'],
  [/https:\/\/drive\.google\.com\/uc\?export=view&id=1FSGS-XJNJiuFPXSs4_nlLFAV_Vg14QfN/g, 'https://lh3.googleusercontent.com/d/1FSGS-XJNJiuFPXSs4_nlLFAV_Vg14QfN=w800'],
  [/https:\/\/drive\.google\.com\/uc\?export=view&id=1ae5XKgImEDJYd7L52WOu84UzmS-pxBLg/g, 'https://lh3.googleusercontent.com/d/1ae5XKgImEDJYd7L52WOu84UzmS-pxBLg=w1200']
]);
