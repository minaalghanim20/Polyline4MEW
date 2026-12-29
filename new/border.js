/* A space between the plot border and the building's own outer wall is outside: open terrace, balcony,
   light strip. Those spaces are drawn as closed areas, so a fill can pick them up and the outline then runs
   along the plot border. Pull such an edge back onto the building's own wall line.

   Geometry only. The plot border is the outermost long line of the panel. Only the bottom side is treated:
   a building's side walls legitimately coincide with the plot border, and the terrace strip in these plans
   sits along the bottom. A side is pulled only when
     - the ring already runs on the plot border there,
     - a parallel line 4 to 30 mm inside covers at least 85% of that side,
     - and the ring already has at least two vertices on that inner line, i.e. the strip is a step in the
       ring and not the whole side. */
export function pullOffPlotBorder(ring, segs, opts={}){
  if(!ring||ring.length<4) return ring;
  const xs=ring.map(p=>p.x), ys=ring.map(p=>p.y);
  const bx=Math.min(...xs), bX=Math.max(...xs), by=Math.min(...ys), bY=Math.max(...ys);
  const w=bX-bx, h=bY-by;
  if(!(w>20&&h>20)) return ring;
  const minIn=opts.minIn||4, maxIn=opts.maxIn||30, cover=opts.cover||0.85;
  const m=20;
  segs=segs.filter(s=>{ const mx=(s[0]+s[2])/2, my=(s[1]+s[3])/2;
    return mx>=bx-m&&mx<=bX+m&&my>=by-m&&my<=bY+m; });
  const H=[], HB=[];
  for(const s of segs){
    if(Math.abs(s[1]-s[3])>0.6) continue;
    const len=Math.abs(s[2]-s[0]);
    if(len>2) H.push(s[1]);
    if(len>w*0.4) HB.push(s[1]);
  }
  if(!H.length||!HB.length) return ring;
  const by0=Math.min(...HB);
  const covH=(y,x0,x1)=>{ let c=0;
    for(const s of segs){ if(Math.abs(s[1]-s[3])>0.6) continue; if(Math.abs(s[1]-y)>0.5) continue;
      const a=Math.min(s[0],s[2]), b=Math.max(s[0],s[2]); c+=Math.max(0,Math.min(b,x1)-Math.max(a,x0)); }
    return c/(x1-x0||1); };
  const on=(v,b)=>Math.abs(v-b)<=0.8;
  const out=ring.map(p=>({x:p.x,y:p.y}));
  if(out.some(p=>on(p.y,by)) && Math.abs(by-by0)<1.5){
    const inside=H.filter(v=>v>by0+minIn && v<by0+maxIn).sort((p,q)=>p-q);
    for(const v of inside){
      if(covH(v,bx,bX)<cover) continue;
      if(out.filter(p=>Math.abs(p.y-v)<=0.8).length<2) continue;
      for(const p of out) if(on(p.y,by)) p.y=v;
      break;
    }
  }
  // and the other way round: when the outline stops on the line just inside the plot border (the border
  // wall's inner face, 1-3 mm in) while the drawing's floor reaches the border itself, put it back on the
  // border. That is how the basement's street side is drawn.
  {
    const near=H.filter(v=>v>by0+0.8 && v<by0+3).sort((p,q)=>p-q);
    for(const v of near){
      const onV=out.filter(p=>Math.abs(p.y-v)<=0.8);
      if(onV.length<2) continue;
      const share=onV.reduce((a,p)=>a+Math.abs(p.x-bx),0);
      if(share<1) continue;
      for(const p of out) if(Math.abs(p.y-v)<=0.8) p.y=by0;
      break;
    }
  }
  return out;
}

/* A single step in the outline - two parallel edges a short distance apart, joined by one edge - is part of
   the floor when it is small: that is how a stair landing or a duct bay is drawn, not a recess. Fill it so the
   outline runs straight on the outer wall face. Geometric only: no coordinates, the size limit does the work. */
export function fillSmallSteps(ring, segs, opts={}){
  const hasTreads=(x0,x1,y0,y1)=>{ const ys=new Set();
    for(const g of segs){ if(Math.abs(g[1]-g[3])>0.6) continue;
      const y=g[1]; if(y<y0-1||y>y1+1) continue;
      const a=Math.min(g[0],g[2]), b=Math.max(g[0],g[2]);
      if(b<x0-1||a>x1+1) continue; if(b-a<3) continue; ys.add(Math.round(y*10)/10); }
    return ys.size>=3; };
  const maxW=opts.maxW==null?25:opts.maxW, maxD=opts.maxD==null?15:opts.maxD, minRun=opts.minRun==null?20:opts.minRun;
  let pts=ring.map(p=>({x:p.x,y:p.y}));
  for(let pass=0;pass<6;pass++){
    let changed=false, n=pts.length;
    for(let i=0;i<n&&!changed;i++){
      const A=pts[(i-1+n)%n], B=pts[i], C=pts[(i+1)%n], D=pts[(i+2)%n], E=pts[(i+3)%n];
      // the step must sit where two long wall runs meet: a landing inside the outer wall looks like that,
      // a small face step does not
      const runIn=Math.hypot(A.x-B.x,A.y-B.y), runOut=Math.hypot(D.x-E.x,D.y-E.y);
      if(runIn<opts.minRun||runOut<opts.minRun) continue;
      const vert=Math.abs(A.x-B.x)<0.6 && Math.abs(C.x-D.x)<0.6;
      const horiz=Math.abs(A.y-B.y)<0.6 && Math.abs(C.y-D.y)<0.6;
      if(vert){
        if(Math.abs(B.y-C.y)>0.6) continue;
        const w=Math.abs(A.x-C.x), d=Math.abs(B.y-D.y);
        if(w<2||w>maxW||d<2||d>maxD) continue;
        if(Math.sign(A.x-C.x)!==Math.sign(B.y-D.y)) continue;
        pts[i]={x:A.x,y:D.y}; pts.splice((i+1)%n,1); changed=true;
      } else if(horiz){
        if(Math.abs(B.x-C.x)>0.6) continue;
        const w=Math.abs(A.y-C.y), d=Math.abs(B.x-D.x);
        if(w<2||w>maxW||d<2||d>maxD) continue;
        if(Math.sign(A.y-C.y)!==Math.sign(B.x-D.x)) continue;
        pts[i]={x:D.x,y:A.y}; pts.splice((i+1)%n,1); changed=true;
      }
    }
    if(!changed) break;
  }
  return pts;
}
