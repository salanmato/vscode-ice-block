// Generates icon.png (128x128): ice square, royal-blue frame, lime block with hard shadow.
import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";
const N = 128, hex = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const ICE = hex("#EFF1F9"), BLUE = hex("#212B99"), LIME = hex("#A9E71B");
const px = (x,y) => {
  if (x<8||y<8||x>=N-8||y>=N-8) return BLUE;
  if (x>=32&&x<88&&y>=32&&y<88) return (x<35||y<35||x>=85||y>=85) ? BLUE : LIME;
  if (x>=40&&x<96&&y>=40&&y<96) return BLUE;                 // shadow
  return ICE;
};
const raw = Buffer.alloc(N*(N*3+1));
for (let y=0;y<N;y++){ raw[y*(N*3+1)]=0; for(let x=0;x<N;x++){ const c=px(x,y); c.forEach((v,i)=>raw[y*(N*3+1)+1+x*3+i]=v);} }
const crc=(b)=>{let c=~0;for(const v of b){c^=v;for(let k=0;k<8;k++)c=(c>>>1)^(0xEDB88320&-(c&1));}return ~c>>>0;};
const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c]);};
const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(N,0);ihdr.writeUInt32BE(N,4);ihdr[8]=8;ihdr[9]=2;
writeFileSync(new URL("../icon.png", import.meta.url), Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",ihdr),chunk("IDAT",deflateSync(raw)),chunk("IEND",Buffer.alloc(0))]));
