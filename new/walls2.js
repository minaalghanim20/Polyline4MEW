// Wall bands + hatch from merged lines, using parallel-family analysis.
export function mergeLines(segs, opts={}){
  const angTol=(opts.angTol||1.2)*Math.PI/180, offTol=opts.offTol||0.09, gapTol=opts.gapTol||0.7;
  const items=[];
  for(const s of segs){
    let ang=Math.atan2(s[3]-s[1],s[2]-s[0]);
    if(ang<0)ang+=Math.PI; if(ang>=Math.PI)ang-=Math.PI;
    const c=Math.cos(ang), sn=Math.sin(ang);
    const off=-s[0]*sn+s[1]*c;
    const t0=s[0]*c+s[1]*sn, t1=s[2]*c+s[3]*sn;
    const L=Math.hypot(s[2]-s[0],s[3]-s[1]);
    if(L<0.02)continue;
    items.push({ang,off,a:Math.min(t0,t1),b:Math.max(t0,t1),L});
  }
  items.sort((p,q)=>p.ang-q.ang||p.off-q.off);
  const clusters=[]; let cur=[], curAng=null;
  for(const it of items){
    if(curAng===null||Math.abs(it.ang-curAng)<=angTol){ cur.push(it); if(curAng===null)curAng=it.ang; }
    else { clusters.push(cur); cur=[it]; curAng=it.ang; }
  }
  if(cur.length)clusters.push(cur);
  const lines=[];
  for(const cl of clusters){
    cl.sort((p,q)=>p.off-q.off);
    let group=[], gOff=null;
    const flush=()=>{
      if(!group.length)return;
      group.sort((p,q)=>p.a-q.a);
      let a=group[0].a,b=group[0].b; const iv=[];
      for(let i=1;i<group.length;i++){
        if(group[i].a<=b+gapTol) b=Math.max(b,group[i].b);
        else { iv.push([a,b]); a=group[i].a; b=group[i].b; }
      }
      iv.push([a,b]);
      const ang=group[0].ang, off=group[0].off;
      for(const [ta,tb] of iv) if(tb-ta>=0.25) lines.push({ang,off,a:ta,b:tb,L:tb-ta});
    };
    for(const it of cl){
      if(gOff===null||Math.abs(it.off-gOff)<=offTol){ group.push(it); if(gOff===null)gOff=it.off; }
      else { flush(); group=[it]; gOff=it.off; }
    }
    flush();
  }
  return lines;
}

// returns {bands, hatchLines}
export function analyse(lines, opts={}){
  const minGap=opts.minGap||0.4, maxGap=opts.maxGap||7.0, minLen=opts.minLen||1.0;
  const consis=opts.consis||1.9, minHatch=opts.minHatch||4;
  const byAng=new Map();
  for(const ln of lines){
    if(ln.L<minLen) continue;
    const k=Math.round(ln.ang*180/Math.PI/1.5);
    if(!byAng.has(k))byAng.set(k,[]);
    byAng.get(k).push(ln);
  }
  const bands=[], hatch=[];
  for(const [k,arr] of byAng){
    arr.sort((p,q)=>p.off-q.off);
    let i=0;
    while(i<arr.length){
      let j=i+1;
      const fam=[arr[i]];
      while(j<arr.length){
        const g=arr[j].off-arr[j-1].off;
        if(g<minGap||g>maxGap) break;
        // consistency with previous gaps
        if(fam.length>=2){
          const prev=arr[j-1].off-arr[j-2].off;
          const ratio=Math.max(g,prev)/Math.min(g,prev);
          if(ratio>consis) break;
        }
        fam.push(arr[j]); j++;
      }
      if(fam.length>=minHatch){
        // hatch: long regular family
        const offs=fam.map(f=>f.off);
        const gaps=[]; for(let t=1;t<offs.length;t++) gaps.push(offs[t]-offs[t-1]);
        const med=gaps.slice().sort((a,b)=>a-b)[Math.floor(gaps.length/2)];
        const reg=gaps.every(g=>Math.abs(g-med)<=med*0.45);
        const spans=fam.every(f=>f.L>2.5);
        if(reg&&spans){ hatch.push(...fam); i=j; continue; }
      }
      if(fam.length>=2&&fam.length<=3){
        const a=Math.max(...fam.map(f=>f.a)), b=Math.min(...fam.map(f=>f.b));
        if(b-a>0.5*minLen){
          const off0=fam[0].off, off1=fam[fam.length-1].off;
          bands.push({ang:fam[0].ang, off0, off1, a, b, w:off1-off0});
        }
      }
      i=Math.max(i+1,j>i?1:1);
      if(j>i) { /* continue from next line */ }
    }
  }
  return {bands, hatch};
}
export function bandPolys(bands){
  return bands.map(b=>{
    const c=Math.cos(b.ang), sn=Math.sin(b.ang);
    const P=(off,t)=>[c*t - sn*off, sn*t + c*off];
    const p1=P(b.off0,b.a), p2=P(b.off0,b.b), p3=P(b.off1,b.b), p4=P(b.off1,b.a);
    return {pts:[{x:p1[0],y:p1[1]},{x:p2[0],y:p2[1]},{x:p3[0],y:p3[1]},{x:p4[0],y:p4[1]}], fill:1};
  });
}
export function hatchPolys(hatch){
  return hatch.map(h=>{
    const c=Math.cos(h.ang), sn=Math.sin(h.ang);
    const P=(off,t)=>[c*t - sn*off, sn*t + c*off];
    const p1=P(h.off-0.15,h.a), p2=P(h.off-0.15,h.b), p3=P(h.off+0.15,h.b), p4=P(h.off+0.15,h.a);
    return {pts:[{x:p1[0],y:p1[1]},{x:p2[0],y:p2[1]},{x:p3[0],y:p3[1]},{x:p4[0],y:p4[1]}], fill:1};
  });
}
