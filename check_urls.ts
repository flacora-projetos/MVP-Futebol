import * as https from 'https';

const urls = [
  "https://images.unsplash.com/photo-1518605368461-1e1e114a589e?q=80&w=2500",
  "https://images.unsplash.com/photo-1543269664-56d74c6328ae?q=80&w=1200",
  "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=2000",
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
  "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800",
  "https://images.unsplash.com/photo-1510566337590-2fc1f21100ce?q=80&w=1200",
  "https://images.unsplash.com/photo-1574629810360-7efbb9274e58?q=80&w=800",
  "https://images.unsplash.com/photo-1431631927486-66062f68c558?q=80&w=1200",
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=800",
  "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2000",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800",
  "https://images.unsplash.com/photo-1606228281437-dd22c7ebd014?q=80&w=1200",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200"
];

urls.forEach(url => {
  https.get(url, (res) => {
    console.log(`${res.statusCode} ${url}`);
  }).on('error', (e) => {
    console.error(`Error ${url}: ${e.message}`);
  });
});
