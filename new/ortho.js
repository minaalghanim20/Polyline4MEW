// Snap a traced outline onto the drawing's own straight wall faces.
// The plan is orthogonal, so every real corner sits where a vertical wall line
// and a horizontal wall line cross. Pull each ring vertex onto the nearest such
// lines, then force each edge to be exactly horizontal or vertical.
export function orthoSnap(ring, segs, opts={}){
  const tol=opts.tol==null?12:opts.tol, minLen=opts.minLen==null?4:opts.minLen;
  const xs=Math.min(...ring.map(p=>p.x)), xe=Math.max(...ring.map(p=>p.x));
  const ys=Math.min(...ring.map(p=>p.y)), ye=Math.max(...ring.map(p=>p.y));
  const XS=[], YS=[];
  for(const s of segs||[]){
    const dx=Math.abs(s[2]-s[0]), dy=Math.abs(s[3]-s[1]);
    if(dx<0.6 && dy>=minLen){
      const x=(s[0]+s[2])/2, a=Math.min(s[1],s[3]), b=Math.max(s[1],s[3]);
      if(b<ys-tol||a>ye+tol) continue;
      XS.push({c:x,len:dy});
    } else if(dy<0.6 && dx>=minLen){
      const y=(s[1]+s[3])/2, a=Math.min(s[0],s[2]), b=Math.max(s[0],s[2]);
      if(b<xs-tol||a>xe+tol) continue;
      YS.push({c:y,len:dx});
    }
  }
  // Prefer the wall's OUTER face. The sheet draws both faces of a 200-250 mm wall,
  // a couple of paper mm apart, and the floor area is measured to the outside.
  const cx=ring.reduce((a,p)=>a+p.x,0)/ring.length, cy=ring.reduce((a,p)=>a+p.y,0)/ring.length;
  // A panel's frame and border lines are the longest on the sheet. They are not walls, so they
  // must never be chosen as the face: drop anything carrying more than 150 mm of line.
  const fold=(arr)=>{ const m=new Map();
    for(const o of arr){ const k=o.c.toFixed(1); m.set(k,(m.get(k)||0)+o.len); }
    const av=[];
    return [...m.entries()].map(([k,len])=>({c:+k,len}))
      .filter(o=>!av.some(v=>Math.abs(v-o.c)<2.6)); };
  const XL=fold(XS), YL=fold(YS);
  const XSn=XS.map(o=>o.c), YSn=YS.map(o=>o.c);
  const nearPlain=(arr,v,t,isX)=>{
    let best=v, bd=t, outer=null, od=Infinity;
    const out=isX?(v<cx?-1:1):(v<cy?-1:1);
    for(const a of arr){
      const d=Math.abs(a-v);
      if(d<bd){ bd=d; best=a; }
      const sd=(a-v)*out;
      if(sd>=0 && d<od){ od=d; outer=a; }
    }
    if(outer!=null && od<=bd+6.5) return outer;
    return best;
  };
  const near=(arr,v,t,isX)=>{
    if(!opts.stubGuard) return nearPlain(isX?XSn:YSn,v,t,isX);
    let best=v, bd=t, outer=null, od=Infinity;
    const out=isX?(v<cx?-1:1):(v<cy?-1:1);
    for(const a of arr){
      const d=Math.abs(a.c-v);
      if(d<bd){ bd=d; best=a.c; }
      if(a.len>=(isX?12:15)){
        const sd=(a.c-v)*out;
        if(sd>=0 && d<od){ od=d; outer=a.c; }
      }
    }
    if(outer!=null && od<=bd+6.5) return outer;
    return best;
  };
  let pts=ring.map(p=>({x:near(XL,p.x,tol,true), y:near(YL,p.y,tol,false)}));
  // drop repeats
  const ded=[];
  for(const p of pts){
    const q=ded[ded.length-1];
    if(q && Math.abs(q.x-p.x)<0.15 && Math.abs(q.y-p.y)<0.15) continue;
    ded.push(p);
  }
  while(ded.length>3 && Math.abs(ded[0].x-ded[ded.length-1].x)<0.15 && Math.abs(ded[0].y-ded[ded.length-1].y)<0.15) ded.pop();
  pts=ded;
  // square the corners: each edge becomes exactly horizontal or vertical,
  // moving the vertex that sits further from a wall line
  for(let pass=0;pass<4;pass++){
    let moved=0;
    for(let i=0;i<pts.length;i++){
      const a=pts[i], b=pts[(i+1)%pts.length];
      const dx=b.x-a.x, dy=b.y-a.y;
      if(Math.abs(dx)<0.15||Math.abs(dy)<0.15) continue;
      if(Math.abs(dx)>=Math.abs(dy)){
        // horizontal edge: both ends share a y. When the two ends sit on the two faces of the
        // same wall (a couple of paper mm apart), take the OUTER face: floor area is measured outside.
        const t=(Math.abs(a.y-b.y)<=4)?((Math.abs(a.y-cy)>=Math.abs(b.y-cy))?a.y:b.y)
                                      :((Math.abs(near(YS,a.y,tol,false)-a.y)<=Math.abs(near(YS,b.y,tol,false)-b.y))?a.y:b.y);
        a.y=t; b.y=t;
      } else {
        const t=(Math.abs(a.x-b.x)<=4)?((Math.abs(a.x-cx)>=Math.abs(b.x-cx))?a.x:b.x)
                                      :((Math.abs(near(XS,a.x,tol,true)-a.x)<=Math.abs(near(XS,b.x,tol,true)-b.x))?a.x:b.x);
        a.x=t; b.x=t;
      }
      moved++;
    }
    // remove collinear runs
    const out=[];
    for(let i=0;i<pts.length;i++){
      const a=pts[(i-1+pts.length)%pts.length], b=pts[i], c=pts[(i+1)%pts.length];
      const cross=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
      const len=Math.hypot(c.x-a.x,c.y-a.y);
      if(len>0.2 && Math.abs(cross)/len<0.25) continue;   // b lies on a-c
      out.push(b);
    }
    if(out.length>3) pts=out;
    if(!moved) break;
  }
  return pts;
}

// Fill small inward notches on a straight edge: a stair core that was left out of the
// footprint shows up as a shallow rectangular bite between two points on the same wall face.
// Stair treads are internal stair, so the bite is filled. Only shallow, narrow bites go.
export function fillSmallNotches(ring, opts={}){
  const maxW=opts.maxW==null?46:opts.maxW, maxD=opts.maxD==null?22:opts.maxD;
  let pts=ring.slice();
  for(let pass=0;pass<8;pass++){
    let changed=false, n=pts.length;
    for(let i=0;i<n && !changed;i++){
      for(let span=2;span<=Math.min(8,n-2);span++){
        const j=(i+span)%n;
        const a=pts[i], b=pts[j];
        const mid=[]; for(let k=1;k<span;k++) mid.push(pts[(i+k)%n]);
        if(!mid.length) continue;
        const sameY=Math.abs(a.y-b.y)<0.6, sameX=Math.abs(a.x-b.x)<0.6;
        if(!sameY&&!sameX) continue;
        const w=sameY?Math.abs(a.x-b.x):Math.abs(a.y-b.y);
        if(w>maxW) continue;
        const dep=mid.map(q=>sameY?Math.abs(q.y-a.y):Math.abs(q.x-a.x));
        if(Math.max(...dep)>maxD) continue;
        if(Math.max(...dep)<0.4) { pts=pts.filter((_,k)=>k!==((i+1)%n)); changed=true; break; }
        pts=pts.filter((_,k)=>{ const r=(k-i+n)%n; return !(r>0&&r<span); });
        changed=true; break;
      }
    }
    if(!changed) break;
  }
  return pts;
}

// Pull small projections back onto the outer wall face. A stair bay or a window box drawn
// just outside the wall shows as a step of a few mm past the line most of that side sits on.
export function trimExcursions(ring, opts={}){
  const maxD=opts.maxD==null?20:opts.maxD;
  let pts=ring.map(p=>({x:p.x,y:p.y}));
  const sides=[{k:'y',dir:-1},{k:'y',dir:1},{k:'x',dir:-1},{k:'x',dir:1}];
  for(const side of sides){
    const k=side.k, other=k==='x'?'y':'x';
    const tot=new Map();
    for(let i=0;i<pts.length;i++){
      const a=pts[i], b=pts[(i+1)%pts.length];
      if(Math.abs(a[k]-b[k])>0.5) continue;
      const len=Math.abs(a[other]-b[other]);
      if(len<2) continue;
      const key=a[k].toFixed(1);
      tot.set(key,(tot.get(key)||0)+len);
    }
    if(!tot.size) continue;
    const span=Math.max(...pts.map(p=>p[k]))-Math.min(...pts.map(p=>p[k]));
    const minLen=span*0.25;
    const cands=[...tot.entries()].filter(([,l])=>l>=minLen).map(([c])=>+c);
    if(!cands.length) continue;
    const face=(side.dir<0)?Math.min(...cands):Math.max(...cands);
    for(const p of pts){
      const d=(p[k]-face)*side.dir;
      if(d>0.5 && d<=maxD) p[k]=face;
    }
  }
  // drop repeats and collinear runs left by the trim
  const ded=[];
  for(const q of pts){
    const l=ded[ded.length-1];
    if(l && Math.abs(l.x-q.x)<0.2 && Math.abs(l.y-q.y)<0.2) continue;
    ded.push(q);
  }
  while(ded.length>3 && Math.abs(ded[0].x-ded[ded.length-1].x)<0.2 && Math.abs(ded[0].y-ded[ded.length-1].y)<0.2) ded.pop();
  const out=[];
  for(let i=0;i<ded.length;i++){
    const a=ded[(i-1+ded.length)%ded.length], b=ded[i], c=ded[(i+1)%ded.length];
    const cross=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    const len=Math.hypot(c.x-a.x,c.y-a.y);
    if(len>0.2 && Math.abs(cross)/len<0.2) continue;
    out.push(b);
  }
  return out.length>3?out:ded;
}
