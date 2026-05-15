const https = require('https');

https.get('https://drive.google.com/uc?export=view&id=11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm', (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', res.headers);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log('Data length:', data.length, 'Data snippet:', data.substring(0, 200)));
});
