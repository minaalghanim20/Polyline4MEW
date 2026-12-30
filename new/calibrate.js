import fs from 'fs'; import vm from 'vm';
const win={console, TextDecoder, TextEncoder, Blob, URL, atob, btoa, crypto:globalThis.crypto, DecompressionStream, CompressionStream, Response, ReadableStream};
win.window=win; win.self=win; win.globalThis=win;
const ctx=vm.createContext(win);
vm.runInContext('globalThis.__toBuf=function(a){const u=new Uint8Array(a.length); u.set(a); return u.buffer;};', ctx);
vm.runInContext(fs.readFileSync('parser.js','utf8'), ctx, {filename:'parser.js'});
const dbg=win.__dbg;

/* Scale calibration from the drawing's own dimension labels.
   A dimension label sits a millimetre or two from its dimension line, and
   that line's paper length is the measured distance in paper mm:
        denom = value x unit / L      (denom = real mm per paper mm)
   Offices label in mm or cm, so both units are offered for every label and
   the drawing's own labels decide by mass. Strays (ticks, wall lines, titles)
   fall outside the narrow winning bin, so they do not move the answer. */
export function calibrate(sheet, opts={}){
  const NEAR=opts.near||3.5, MINL=opts.minLen||3, LO=20, HI=800, BIN=0.02;
  const segs=sheet.segs||[], texts=sheet.texts||[];
  const votes=new Map(); let usedTexts=0, cands=0;
  const segList=segs.map(s=>[s[0],s[1],s[2],s[3],Math.hypot(s[2]-s[0],s[3]-s[1])]).filter(s=>s[4]>=MINL);
  const cell=32, grid=new Map(), key=(i,j)=>i+','+j;
  for(const s of segList){
    const i0=Math.floor(Math.min(s[0],s[2])/cell), i1=Math.floor(Math.max(s[0],s[2])/cell);
    const j0=Math.floor(Math.min(s[1],s[3])/cell), j1=Math.floor(Math.max(s[1],s[3])/cell);
    if((i1-i0)+(j1-j0)>40) continue;
    for(let i=i0;i<=i1;i++) for(let j=j0;j<=j1;j++){
      const k=key(i,j); let a=grid.get(k); if(!a){a=[];grid.set(k,a);} a.push(s);
    }
  }
  for(const t of texts){
    const raw=String(t.text==null?'':t.text).trim().replace(/,/g,'');
    if(!/^\d{2,5}(\.\d+)?$/.test(raw)) continue;
    const v=parseFloat(raw); if(!(v>=20&&v<=50000)) continue;
    const cx=Math.floor(t.x/cell), cy=Math.floor(t.y/cell);
    let hit=false; const mine=new Set();
    for(let i=cx-1;i<=cx+1;i++) for(let j=cy-1;j<=cy+1;j++){
      const a=grid.get(key(i,j)); if(!a) continue;
      for(const s of a){
        const L=s[4];
        const dx=(s[2]-s[0])/L, dy=(s[3]-s[1])/L;
        const d=Math.abs((t.x-s[0])*dy-(t.y-s[1])*dx);
        const along=(t.x-s[0])*dx+(t.y-s[1])*dy;
        if(d>NEAR) continue;
        if(along<-1||along>L+1) continue;
        for(const u of [1,10]){
          const cand=v*u/L;
          if(!(cand>=LO&&cand<=HI)) continue;
          const bin=Math.round(cand/BIN)*BIN;
          votes.set(bin,(votes.get(bin)||0)+1); cands++; hit=true;
        }
      }
    }
    if(hit) usedTexts++;
  }
  /* Score each candidate by the mass of labels in a narrow window around it,
     not by the single fullest bin: a systematic neighbour (labels paired with
     the wall face instead of the axis) can win one bin by a few votes, while
     the true scale still collects more labels around it. */
  const sorted=[...votes.entries()].sort((a,b)=>a[0]-b[0]);
  const W=0.15;
  let peak=[null,0];
  for(let i=0;i<sorted.length;i++){
    let c=0;
    for(let j=i;j<sorted.length&&sorted[j][0]-sorted[i][0]<=W;j++) c+=sorted[j][1];
    if(c>peak[1]) peak=[sorted[i][0],c];
  }
  let num=0, den=0;
  for(const [bin,c] of sorted) if(Math.abs(bin-peak[0])<=W){ num+=bin*c; den+=c; }
  const totalVotes=sorted.reduce((a,[,c])=>a+c,0);
  return {denom:den?num/den:null, peakBin:peak[0], peakVotes:peak[1], totalVotes,
    share:totalVotes?peak[1]/totalVotes:0, usedTexts, cands, top:sorted.slice(0,6)};
}

if(import.meta.url===`file://${process.argv[1]}`){
  for(const f of process.argv.slice(2)){
    const host=fs.readFileSync(f);
    const doc=await dbg.parseDWF(win.__toBuf(new Uint8Array(host)));
    const s=(doc.sheets&&doc.sheets.length)?doc.sheets[0]:doc;
    const c=calibrate(s);
    console.log(f.split('/').pop(), JSON.stringify({denom:c.denom&&+c.denom.toFixed(2), peak:c.peakBin, votes:c.peakVotes, share:+(c.share*100).toFixed(1), used:c.usedTexts, top:c.top}));
  }
}
