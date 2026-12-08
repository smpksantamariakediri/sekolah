const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function cleanLogo() {
  const src = 'assets/img/logo.png';
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: ch } = info;
  const idx = (x, y) => (y * w + x) * ch;
  const isBg = (i) => data[i] < 60 && data[i+1] < 60 && data[i+2] < 60;
  const vis = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) { stack.push([x,0],[x,h-1]); }
  for (let y = 0; y < h; y++) { stack.push([0,y],[w-1,y]); }
  while (stack.length) {
    const [x,y] = stack.pop();
    if (x<0||y<0||x>=w||y>=h) continue;
    const p = y*w+x;
    if (vis[p]) continue;
    if (!isBg(idx(x,y))) continue;
    vis[p] = 1;
    data[idx(x,y)+3] = 0;
    stack.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);
  }
  // soften dark halo touching transparent
  const copy = Buffer.from(data);
  for (let y=0;y<h;y++) for (let x=0;x<w;x++) {
    const p=y*w+x; if (vis[p]) continue;
    const i=idx(x,y);
    const lum = 0.299*data[i]+0.587*data[i+1]+0.114*data[i+2];
    if (lum > 75) continue;
    let near=false;
    for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx=x+dx, ny=y+dy;
      if (nx>=0&&ny>=0&&nx<w&&ny<h&&vis[ny*w+nx]) near=true;
    }
    if (near) copy[i+3] = 40;
  }
  await sharp(copy, { raw: { width: w, height: h, channels: ch } })
    .trim({ threshold: 1 })
    .extend({ top: 8, bottom: 8, left: 8, right: 8, background: { r:0,g:0,b:0,alpha:0 } })
    .png({ compressionLevel: 9 })
    .toFile('assets/img/logo-clean.png');
  fs.renameSync('assets/img/logo-clean.png', 'assets/img/logo.png');
  await sharp('assets/img/logo.png').resize(256).png().toFile('assets/img/logo-256.png');
  await sharp('assets/img/logo.png').resize(64).png().toFile('assets/img/favicon.png');
  console.log('logo cleaned', await sharp('assets/img/logo.png').metadata());
}

async function photos() {
  const map = {
    'vibe_images/hero-campus_1796745471754_58a5dece.png': 'hero',
    'vibe_images/students-activity_1796745541956_d8417a1c.png': 'belajar',
    'vibe_images/library_1796745616887_1a5d481d.png': 'perpustakaan',
    'vibe_images/extracurricular_1796745682735_101d8cc0.png': 'ekstrakurikuler',
  };
  for (const [src, name] of Object.entries(map)) {
    await sharp(src).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`assets/img/${name}.webp`);
    await sharp(src).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`assets/img/${name}-sm.webp`);
  }
  await sharp('vibe_images/hero-campus_1796745471754_58a5dece.png').resize(1200,630,{fit:'cover'}).webp({quality:82}).toFile('assets/img/og.webp');
  console.log('photos done');
}
(async()=>{ await cleanLogo(); await photos(); })().catch(e=>{console.error(e);process.exit(1)});
