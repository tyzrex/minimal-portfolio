import fs from 'node:fs';
import sharp from 'sharp';
const { contours, dotIndex } = JSON.parse(fs.readFileSync('src/content/brand-geometry.json','utf8'));
// The same letter geometry as the interactive mark, simplified for small tabs.
const point = ([x,y], z) => {
 const yaw=-.25,pitch=.12;
 const px=x*Math.cos(yaw)+z*Math.sin(yaw);
 const pz=-x*Math.sin(yaw)+z*Math.cos(yaw);
 return `${(32+px*.105).toFixed(3)},${(32+(y*Math.cos(pitch)-pz*Math.sin(pitch))*.105).toFixed(3)}`;
};
const face = (cs,z) => cs.map(c=>`M${c.map(p=>point(p,z)).join('L')}Z`).join('');
const letters=contours.slice(0,dotIndex);
const sides=letters.flatMap(c=>c.slice(0,-1).map((p,i)=>`M${point(p,-28)}L${point(c[i+1],-28)}L${point(c[i+1],28)}L${point(p,28)}Z`)).join('');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><title>Sulav Baral — sb.</title><rect width="64" height="64" rx="14" fill="#080808"/><path d="${sides}" fill="#d5211b"/><path d="${face(letters,-28)}" fill="#fafafa" fill-rule="evenodd"/><path d="${face([contours[dotIndex]],-28)}" fill="#e1251b"/></svg>`;
fs.writeFileSync('src/app/icon.svg',svg);
await sharp(Buffer.from(svg)).resize(180,180).png().toFile('src/app/apple-icon.png');
await sharp(Buffer.from(svg)).resize(256,256).png().toFile('/tmp/portfolio-brand-icon.png');
// ICO entries can contain PNG image data; include actual tab-size renders.
const sizes=[16,32,48];
const images=await Promise.all(sizes.map(size=>sharp(Buffer.from(svg)).resize(size,size).png().toBuffer()));
const header=Buffer.alloc(6+16*sizes.length);header.writeUInt16LE(1,2);header.writeUInt16LE(sizes.length,4);
let offset=header.length;
images.forEach((data,i)=>{const p=6+i*16;header[p]=sizes[i];header[p+1]=sizes[i];header.writeUInt16LE(1,p+4);header.writeUInt16LE(32,p+6);header.writeUInt32LE(data.length,p+8);header.writeUInt32LE(offset,p+12);offset+=data.length;});
fs.writeFileSync('src/app/favicon.ico',Buffer.concat([header,...images]));
