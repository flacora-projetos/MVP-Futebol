import * as https from 'https';

https.get('https://drive.google.com/thumbnail?id=11R2eGXuYFXLBAdP9TcOTeGLLFdta5SCm&sz=w1000', (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Location:', res.headers.location);
}).on('error', console.error);
