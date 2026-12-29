// one floor, end to end: two seal radii, recovery of labelled rooms, splits, roof union
import {readFloor, outline} from './floor2.js';
export function outlineFloor(doc, region, key, opts={}){
  const O={denom:opts.denom||131.8, sealR:3, wallTouch:6, notchFill:8, needRoom:true, unlabeledMax:12,
           dropCross:true, dropShaft:1, cutCross:true, cutCrossMin:4, cutX:true, cutXMin:3, cutShafts:false, stairFill:true, stairFillR:32, stairFillMax:16, wallFaceCap:true, wallPairCap:false, ...opts};
  const R=readFloor(doc,region,O);
  const res0=outline(R);
  const R2=readFloor(doc,region,{...O,sealR:12});
  const keptIds=new Set(res0.kept.map(k=>k.id));
  const extra=new Uint8Array(R.W*R.H);
  const recovered=[];
  for(const sp of R2.regions){
    if(!sp.closed||!sp.roomLbl||!sp.roomLbl.length) continue;
    const i=Math.round(R2.grid.X(sp.cx)), j=Math.round(R2.grid.Y(sp.cy));
    if(i<0||j<0||i>=R.W||j>=R.H) continue;
    const l=R.reg.lab[j*R.W+i];
    if(l<0||keptIds.has(l)) continue;
    for(let p=0;p<R.W*R.H;p++) if(R2.reg.lab[p]===sp.id) extra[p]=1;
    recovered.push(sp.areaM2.toFixed(1)+'('+sp.roomLbl[0]+')');
  }
  const dropK=new Uint8Array(R.W*R.H);
  const splits=[];
  for(const k of res0.kept){
    const subs=[];
    for(const sp of R2.regions){
      if(!sp.closed) continue;
      if(!((sp.roomLbl&&sp.roomLbl.length)||(key==='ROOF'&&sp.areaM2<=12)||sp.areaM2>12)) continue;
      const i=Math.round(R2.grid.X(sp.cx)), j=Math.round(R2.grid.Y(sp.cy));
      if(i<0||j<0||i>=R.W||j>=R.H) continue;
      if(R.reg.lab[j*R.W+i]===k.id) subs.push(sp);
    }
    if(!subs.length) continue;
    const keepSubs=subs.filter(sp=>(sp.roomLbl&&sp.roomLbl.length)||sp.areaM2<=12);
    const sum=keepSubs.reduce((a,b)=>a+b.areaM2,0);
    const openLab=(k.outLbl&&k.outLbl.length)||/ROOF|OPEN/i.test((k.roomLbl||[]).join(' '));
    if(keepSubs.length===subs.length && sum > 0.85*k.areaM2 && !openLab) continue;
    for(let p=0;p<R.W*R.H;p++) if(R.reg.lab[p]===k.id) dropK[p]=1;
    for(const sp of keepSubs) for(let p=0;p<R.W*R.H;p++) if(R2.reg.lab[p]===sp.id) extra[p]=1;
    splits.push(k.areaM2.toFixed(0)+'->'+sum.toFixed(0));
  }
  let res;
  if(key==='ROOF'){
    const dropAll=new Uint8Array(R.W*R.H);
    for(const k of res0.kept) for(let p=0;p<R.W*R.H;p++) if(R.reg.lab[p]===k.id) dropAll[p]=1;
    const add=new Uint8Array(R.W*R.H);
    for(const sr of [4,5,6,7]){
      const T=readFloor(doc,region,{...O,sealR:sr});
      for(const sp of T.regions){
        if(!sp.closed||sp.areaM2>40) continue;
        if(sp.outLbl&&sp.outLbl.length) continue;
        if(!(sp.roomLbl&&sp.roomLbl.length)&&sp.areaM2>12) continue;
        for(let p=0;p<R.W*R.H;p++) if(T.reg.lab[p]===sp.id) add[p]=1;
      }
    }
    res=outline(R,{extraKeep:add,dropKeep:dropAll,growRaw:true});
  } else {
    res=outline(R,{extraKeep:extra,dropKeep:(opts.splitReplace?dropK:null),growRaw:!!opts.growRaw});
  }
  return {R,res,recovered,splits};
}
