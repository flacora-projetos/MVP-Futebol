import * as fs from 'fs';
import * as path from 'path';

function updateSpecsAndRisks() {
  const filePath = 'src/components/sections/SpecsAndRisksSection.tsx';
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace Requisitos recomendados line 26
  content = content.replace(
    /src="https:\/\/loremflickr\.com\/1200\/800\/soccer\?lock=14"/,
    'src="https://lh3.googleusercontent.com/d/1uB0c5EHfFDBzsNbBd1Rvza3yCHGWlli9=w1200"'
  );

  // Add Img to Riscos
  content = content.replace(
    /<div className="bg-white0 p-8 rounded-2xl border border-gray-200">/g,
    `<div className="flex flex-col gap-6"><div className="w-full aspect-video rounded-2xl overflow-hidden border border-gray-200 shadow-sm"><img src="https://lh3.googleusercontent.com/d/19zrr8HYX4VBiv0t5UH-A0MW6bYifB2ob=w1200" alt="Riscos" className="w-full h-full object-cover" /></div><div className="bg-white0 p-8 rounded-2xl border border-gray-200">`
  );
  
  // Need to close that div we added around Riscos
  content = content.replace(
    /<\/ul>\s*<\/div>\s*\{\/\* Mitigação \*\/\}/g,
    `</ul></div></div>\n\n          {/* Mitigação */}`
  );

  fs.writeFileSync(filePath, content);
  console.log('Fixed SpecsAndRisksSection');
}

function updateConclusion() {
  const filePath = 'src/components/sections/ConclusionFaqSection.tsx';
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(
    /src="https:\/\/loremflickr\.com\/[^\"]*lock=1"/,
    'src="https://lh3.googleusercontent.com/d/1KCZbA0_Uo3XC27AtmuTmnU45wlLQHpHd=w1200"'
  );

  fs.writeFileSync(filePath, content);
  console.log('Fixed ConclusionFaqSection');
}

function updateInvestments() {
  const filePath = 'src/components/sections/InvestmentSection.tsx';
  let content = fs.readFileSync(filePath, 'utf8');

  // Add image between SectionHeader and the div
  content = content.replace(
    /<div className="mt-12 bg-\[\#F7F7F7\]/g,
    `<div className="mt-12 w-full aspect-video md:aspect-[3/1] rounded-3xl overflow-hidden border border-gray-200 shadow-sm"><img src="https://lh3.googleusercontent.com/d/1NjrH7UwbMVZBEzJ4BBLxhL0pJPKUen_p=w1600" alt="Investimentos" className="w-full h-full object-cover" /></div><div className="mt-6 bg-[#F7F7F7]`
  );

  fs.writeFileSync(filePath, content);
  console.log('Fixed InvestmentSection');
}

updateSpecsAndRisks();
updateConclusion();
updateInvestments();
