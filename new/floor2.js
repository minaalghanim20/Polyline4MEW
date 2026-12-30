import * as E from './engine.js';
import {mergeLines} from './walls2.js';

/* A pool is not air-conditioned, so it is out of the outline, like a terrace,
   balcony or courtyard. Mina's standing rule. */
export const OUTDOOR=/(OPEN|SKY ?LIGHT|COURT|ROOF|TERRACE|BALCON|YARD|GARDEN|FENCE|STREET|NEIGHBOU?R|DEDUCT|NOT COUNTED|LIGHT ?WELL|VOID|SHAFT|GRILL|POOL|SWIMMING|مسبح|المسبح|حمام سباحة|حوض)/i;
export const ROOMWORD=/(BED|ROOM|BATH|TOILET|DRESS|MAID|LIVING|KITCHEN|PANTRY|WASH|STORE|HALL|LOBBY|SITTING|RECEPTION|DEWAN|MUGALLAT|DRIVER|LIFT|SHOWER|MECH|GUEST|LAUNDRY|MAJLIS|SERVICE|PASSAGE|CORRIDOR|STAIR|GALLERY|DINING|OFFICE)/i;
const NORM=s=>String(s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');

export function readFloor(doc, region, opts={}){
  const O={closeR:1.2, openR:0.45, sealR:5.5, blobMin:1.5, ppmLong:2800,
           roomMin:1.5, roomMax:400, coverTol:0.30, denom:100, wallTouch:2.8, dropOutdoor:true, notchFill:0, needRoom:false, unlabeledMax:12, dropCross:false, minWallCover:0, dropDense:0, ...opts};
  const segs=doc.segs.filter(s=>{const x=(s[0]+s[2])/2,y=(s[1]+s[3])/2; return x>=region.x0&&x<=region.x1&&y>=region.y0&&y<=region.y1;});
  const polys=doc.polys.filter(p=>{const q=p.pts[0]; return q.x>=region.x0&&q.x<=region.x1&&q.y>=region.y0&&q.y<=region.y1;});
  const ppm=Math.min(18, O.ppmLong/Math.max(region.x1-region.x0, region.y1-region.y0));
  const grid=E.makeGrid(region,ppm);
  const W=grid.w,H=grid.h;
  const G=E.rasterSegs(grid,segs), F=E.rasterPolys(grid,polys);
  const geom=E.or(G,F);
  let wall=E.opening(E.closing(geom,W,H,O.closeR*ppm),W,H,O.openR*ppm);
  { const cc=E.components(wall,W,H); const minPx=O.blobMin*ppm*ppm;
    const drop=new Uint8Array(W*H);
    for(let i=0;i<W*H;i++){ const l=cc.lab[i]; if(l>=0&&cc.comps[l].area<minPx) drop[i]=1; }
    wall=E.minus(wall,drop); }
  { const t=1.6; const bx=Math.round(t*ppm);
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      if(i<bx||j<bx||i>=W-bx||j>=H-bx) wall[j*W+i]=0; } }
  const wallU=wall.slice(); // unsealed wall bands
  const sealed=E.closing(wall,W,H,O.sealR*ppm);
  const free=E.invert(sealed);
  const reach=new Uint8Array(W*H); const st=new Int32Array(W*H); let sp=0;
  const push=i=>{ if(free[i]&&!reach[i]){reach[i]=1; st[sp++]=i;} };
  for(let x=0;x<W;x++){ push(x); push((H-1)*W+x); }
  for(let y=0;y<H;y++){ push(y*W); push(y*W+W-1); }
  while(sp>0){ const c=st[--sp]; const cx=c%W, cy=(c-cx)/W;
    if(cx>0)push(c-1); if(cx<W-1)push(c+1); if(cy>0)push(c-W); if(cy<H-1)push(c+W); }
  const labels=doc.texts.filter(t=>t.x>=region.x0&&t.x<=region.x1&&t.y>=region.y0&&t.y<=region.y1);
  const cover=E.dilate(geom,W,H,0.8*ppm); // thin cover for hatch density
  const dtW=E.distToSet(E.invert(wallU),W,H);
  const thick=new Uint8Array(W*H);
  const thickPx=0.6*ppm;
  for(let i=0;i<W*H;i++) if(wallU[i]&&dtW[i]>=thickPx) thick[i]=1;
  const thickNear=E.dilate(thick,W,H,2);
  const reg=E.components(free,W,H);
  // each label belongs to exactly one space: the space containing it, else the nearest one within 8 mm
  const labelMap=new Map();
  {
    const R8=Math.round(8*ppm);
    for(const t of labels){
      const txt=NORM(t.text);
      if(/PLAN|FLOOR|ELEVATION|SECTION/.test(txt)) continue;
      const isOut=OUTDOOR.test(txt), isRoom=ROOMWORD.test(txt);
      if(!isOut&&!isRoom) continue;
      const i=Math.round(grid.X(t.x)), j=Math.round(grid.Y(t.y));
      let best=-1,bd=1e9;
      for(let dj=-R8;dj<=R8;dj++)for(let di=-R8;di<=R8;di++){
        const ii=i+di, jj=j+dj;
        if(ii<0||jj<0||ii>=W||jj>=H) continue;
        const l=reg.lab[jj*W+ii]; if(l<0) continue;
        const d=Math.hypot(di,dj);
        if(d<bd){bd=d;best=l;}
      }
      if(best<0) continue;
      if(!labelMap.has(best)) labelMap.set(best,[]);
      labelMap.get(best).push({text:String(t.text),out:isOut,room:isRoom,d:bd/ppm,pts:[t.x,t.y]});
    }
  }
  const k=1/(ppm*ppm);
  const regions=reg.comps.map(c=>{
    const closed=!reach[(c.cy|0)*W+(c.cx|0)];
    const areaM2=c.area*k*O.denom*O.denom/1e6;
    // hatch density measured on the region's inner core (away from its own walls)
    const m0=new Uint8Array(W*H);
    for(let j=c.y0;j<=c.y1;j++)for(let i=c.x0;i<=c.x1;i++){ if(reg.lab[j*W+i]===c.id) m0[j*W+i]=1; }
    const core=E.erode(m0,W,H,2.5*ppm);
    let hits=0,tot=0;
    for(let i=0;i<W*H;i++){ if(!core[i])continue; tot++; if(cover[i])hits++; }
    const density= tot>50?hits/tot:0;
    // labels whose grid cell falls in this region
    const inLbl=labelMap.get(c.id)||[];
    let xbox=null, xlab=[];
    let bTot=0,bHit=0;
    for(let j=c.y0;j<=c.y1;j++)for(let i=c.x0;i<=c.x1;i++){
      const p=j*W+i; if(reg.lab[p]!==c.id) continue;
      let edge=false;
      if(i>0&&reg.lab[p-1]!==c.id) edge=true;
      if(i<W-1&&reg.lab[p+1]!==c.id) edge=true;
      if(j>0&&reg.lab[p-W]!==c.id) edge=true;
      if(j<H-1&&reg.lab[p+W]!==c.id) edge=true;
      if(!edge) continue;
      bTot++; if(thickNear[p]) bHit++;
    }
    const wallCover= bTot?bHit/bTot:0;
    // dashed X (lightwell / shaft): two near-equal dashed diagonals crossing at their own midpoints,
    // with the four endpoints on the corners of an axis-aligned rectangle
    let hasCross=false, xlen1=0, xlen2=0;
    {
      const bx0=grid.xOf(c.x0), bx1=grid.xOf(c.x1), by0=grid.yOf(c.y1), by1=grid.yOf(c.y0);
      const inside=[];
      for(const sg of segs){
        const mx=(sg[0]+sg[2])/2, my=(sg[1]+sg[3])/2;
        if(mx<bx0||mx>bx1||my<by0||my>by1) continue;
        const ii=Math.round(grid.X(mx)), jj=Math.round(grid.Y(my));
        if(ii<0||jj<0||ii>=W||jj>=H) continue;
        const l=reg.lab[jj*W+ii];
        if(l>=0 && l!==c.id) continue;
        inside.push(sg);
      }
      if(inside.length>2){
        const lines=mergeLines(inside,{gapTol:2.5,offTol:0.35,angTol:6});
        const dia=lines.filter(L=>{
          const d=L.ang*180/Math.PI;
          return L.L>3 && ((d>=15&&d<=80)||(d>=100&&d<=165));
        }).map(L=>{
          const co=Math.cos(L.ang), si=Math.sin(L.ang);
          return {x1:co*L.a-si*L.off, y1:si*L.a+co*L.off, x2:co*L.b-si*L.off, y2:si*L.b+co*L.off, L:L.L};
        });
        const crosses=(A,B)=>{
          const r1x=A.x2-A.x1, r1y=A.y2-A.y1, r2x=B.x2-B.x1, r2y=B.y2-B.y1;
          const den=r1x*r2y-r1y*r2x; if(Math.abs(den)<1e-9) return false;
          const t=((B.x1-A.x1)*r2y-(B.y1-A.y1)*r2x)/den;
          const u=((B.x1-A.x1)*r1y-(B.y1-A.y1)*r1x)/den;
          return t>0.02&&t<0.98&&u>0.02&&u<0.98;
        };
        for(let i=0;i<dia.length&&!hasCross;i++)for(let j=i+1;j<dia.length&&!hasCross;j++){
          const A=dia[i], B=dia[j];
          if(Math.abs(A.L-B.L)>0.35*Math.max(A.L,B.L)) continue;
          const mAx=(A.x1+A.x2)/2, mAy=(A.y1+A.y2)/2, mBx=(B.x1+B.x2)/2, mBy=(B.y1+B.y2)/2;
          if(Math.hypot(mAx-mBx,mAy-mBy)>0.25*Math.min(A.L,B.L)) continue;
          if(!crosses(A,B)) continue;
          const pts=[[A.x1,A.y1],[A.x2,A.y2],[B.x1,B.y1],[B.x2,B.y2]];
          const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]);
          const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
          const span=Math.max(x1-x0, y1-y0);
          const corners=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]];
          const used=new Set(); let ok=true;
          for(const p of pts){
            let bi=-1, bd=1e9;
            corners.forEach((q,i)=>{ const d=Math.hypot(p[0]-q[0],p[1]-q[1]); if(d<bd){bd=d;bi=i;} });
            if(bd>0.25*span){ ok=false; break; }
            used.add(bi);
          }
          const asp=Math.max((c.x1-c.x0),(c.y1-c.y0))/Math.max(1,Math.min((c.x1-c.x0),(c.y1-c.y0)));
          const minCells=(25*1e6/(O.denom*O.denom))*ppm*ppm;
          if(ok && used.size>=3 && asp>2.8 && c.area>minCells && (x1-x0)>=3 && (y1-y0)>=3){
            hasCross=true; xlen1=A.L; xlen2=B.L;
            xbox={x0, y0, x1, y1};
            xlab=inLbl.filter(t=>{ const lx=t.pts[0], ly=t.pts[1];
              return lx>x0-1.5&&lx<x1+1.5&&ly>y0-1.5&&ly<y1+1.5; }).map(t=>t.text);
          }
        }
      }
    }
    const d1=xlen1, d2=xlen2;
    
    const outLbl=inLbl.filter(t=>OUTDOOR.test(NORM(t.text)));
    const roomLbl=inLbl.filter(t=>ROOMWORD.test(NORM(t.text)));
    const ownRoom=inLbl.filter(t=>t.d<1.0&&t.room).map(t=>t.text);
    return {id:c.id, areaM2, closed, touch:c.touch, density, wallCover, hasCross, xbox, xlab, d1, d2, ownRoom, outLbl:outLbl.map(t=>t.text), roomLbl:roomLbl.map(t=>t.text),
            box:[grid.xOf(c.x0),grid.xOf(c.x1),grid.yOf(c.y1),grid.yOf(c.y0)], cx:grid.xOf(c.cx), cy:grid.yOf(c.cy)};
  });
  return {grid,W,H,ppm,geom,cover,wall,wallU,sealed,reach,reg,regions,segs,polys,labels,O,k,region};
}

export function outline(R, opts={}){
  const {W,H,reg,wall,wallU,regions}=R;
  const O={...R.O,...(opts||{})};
  const kept=[],dropped=[];
  for(const r of regions){
    let why=null;
    if(!r.closed) why='open to outside';
    else if(r.areaM2<O.roomMin) why='too small';
    else if(r.areaM2>O.roomMax) why='too big';
    else if(r.outLbl.length&&O.dropOutdoor) why='outdoor label: '+r.outLbl.join(',');
    else if(O.dropShaft&&(!r.roomLbl||!r.roomLbl.length)){
      const w=Math.abs(r.box[1]-r.box[0]), h=Math.abs(r.box[2]-r.box[3]);
      if(r.density>(O.dropShaftDensity||0.12)&&Math.min(w,h)<=20&&r.areaM2>=6) why='hatched shaft ('+r.areaM2.toFixed(1)+')';
    }
    if(!why&&O.needRoom&&(!r.roomLbl||!r.roomLbl.length)){
      // unlabelled: small vestibules/corridors stay, anything the size of a terrace goes
      if(!(O.unlabeledMax&&r.areaM2<=O.unlabeledMax)) why='no room label ('+r.areaM2.toFixed(1)+')';
    }
    else if(O.minWallCover&&r.wallCover<O.minWallCover) why='parapet-bounded ('+r.wallCover.toFixed(2)+')';
    else if(O.dropDense&&r.density>O.dropDense) why='dense/open ('+r.density.toFixed(2)+')';
    else if(O.dropCross&&r.hasCross&&(!r.ownRoom||!r.ownRoom.length)) why='dashed X (lightwell)';
    else if(O.dropCross&&r.hasCross) console.error('XBLOCKED',r.id,r.areaM2.toFixed(1),JSON.stringify(r.ownRoom),JSON.stringify(r.roomLbl));
    if(why) dropped.push({...r,why}); else kept.push(r);
  }
  const idSet=new Set(kept.map(r=>r.id));
  const keep=new Uint8Array(W*H);
  for(let i=0;i<W*H;i++) if(idSet.has(reg.lab[i])) keep[i]=1;
  if(O.dropKeep){ for(let i=0;i<W*H;i++) if(O.dropKeep[i]) keep[i]=0; }
  if(O.extraKeep){ for(let i=0;i<W*H;i++) if(O.extraKeep[i]) keep[i]=1; }
  // grow each room out through its own walls (geodesic, max 3.5mm) to reach the outer wall face
  const medium=O.growRaw? E.or(wallU,R.geom) : wallU;
  const steps=Math.max(1,Math.round((O.wallTouch||3.0)*R.ppm));
  let fp=E.growGeodesic(keep, medium, W, H, steps);
  // the growth must only reach the room's own walls, never travel along boundary walls into an
  // enclosed yard: cap it at a couple of mm from a kept room
  if(O.growCap){ const cap=Math.max(1,Math.round(O.growCap*R.ppm));
    fp=E.and(fp, E.dilate(keep,W,H,cap)); }
  fp=E.closing(fp,W,H,0.8*R.ppm);
  fp=E.opening(fp,W,H,0.3*R.ppm);
  { const cc=E.components(fp,W,H); const good=new Set();
    for(let i=0;i<W*H;i++) if(keep[i]&&cc.lab[i]>=0) good.add(cc.lab[i]);
    const o2=new Uint8Array(W*H);
    for(let i=0;i<W*H;i++) if(good.has(cc.lab[i])) o2[i]=1;
    fp=o2; }
  // holes: kept-area regions that are open spaces inside the footprint
  const holes=[], cutDone=[], cutBoxes=[];
  for(const k of (O.dropOutdoor?dropped.filter(d=>d.outLbl&&d.outLbl.length):kept)){
    if(!k.outLbl||!k.outLbl.length) continue;
    if(!k.closed) continue;
    if(k.areaM2<2||k.areaM2>O.roomMax) continue;
    { const i=Math.round(R.grid.X(k.cx)), j=Math.round(R.grid.Y(k.cy));
      if(i<0||j<0||i>=W||j>=H||!fp[j*W+i]) continue; }
    const m=new Uint8Array(W*H);
    for(let i=0;i<W*H;i++) if(reg.lab[i]===k.id) m[i]=1;
    const lp=E.traceOutline(m,W,H);
    if(lp.length>10) holes.push({area:k.areaM2, why:k.outLbl.join(','), pts:lp.map(([x,y])=>[R.grid.xOf(x),R.grid.yOf(y)])});
  }
  if(O.notchFill){ // fill notches narrower than 2*notchFill (stair wells, recesses inside the envelope)
    const cl=E.closing(fp,W,H,O.notchFill*R.ppm);
    const filled=E.fillHoles(cl,W,H);
    // only add what the closing added, never new territory beyond 1.5*notchFill from fp
    const near=E.dilate(fp,W,H,1.5*O.notchFill*R.ppm);
    fp=E.or(fp, E.and(E.minus(filled,fp), near));
  }
  if(O.cutCross){ // the dashed-X rectangles are open to the sky or an outside stair: take the WHOLE
    // rectangle out of the kept area, after the notch fill has had its say, so it cannot be refilled
    const cutList=[];
    for(const r of regions) if(r.hasCross&&r.xbox) cutList.push({r, b:r.xbox});
    for(const r of dropped){
      if(O.cutShafts&&/hatched shaft|dashed X/.test(String(r.why||''))&&r.box){
        cutList.push({r, b:{x0:Math.min(r.box[0],r.box[1]), x1:Math.max(r.box[0],r.box[1]),
                            y0:Math.min(r.box[2],r.box[3]), y1:Math.max(r.box[2],r.box[3])}});
      }
    }
    for(const {r,b} of cutList){
      if(!(r.areaM2>=O.cutCrossMin||0)) continue;
      const i0=Math.max(0,Math.floor(Math.min(R.grid.X(b.x0),R.grid.X(b.x1))));
      const i1=Math.min(W-1,Math.ceil(Math.max(R.grid.X(b.x0),R.grid.X(b.x1))));
      const j0=Math.max(0,Math.floor(Math.min(R.grid.Y(b.y0),R.grid.Y(b.y1))));
      const j1=Math.min(H-1,Math.ceil(Math.max(R.grid.Y(b.y0),R.grid.Y(b.y1))));
      let touched=0;
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){ if(fp[j*W+i]){ fp[j*W+i]=0; touched++; } }
      if(touched){ cutDone.push({area:r.areaM2, box:[b.x0,b.y0,b.x1,b.y1]}); cutBoxes.push([b.x0,b.y0,b.x1,b.y1]); }
    }
  }
  if(O.cutX){ // an open-to-sky area or an outside stair is drawn as two crossed dashed diagonals.
    // The dashes are short pieces, so first merge the pieces that lie on one line, then look for
    // two merged lines that cross, and take the rectangle they span out of the kept area.
    const G=[];
    for(const sg of (R.segs||[])){
      const dx=sg[2]-sg[0], dy=sg[3]-sg[1], L=Math.hypot(dx,dy);
      if(Math.abs(dx)<0.15||Math.abs(dy)<0.15||L<0.5) continue;
      const th=Math.atan2(dy,dx), co=Math.cos(th), si=Math.sin(th);
      const nx=-si, ny=co, c=nx*sg[0]+ny*sg[1];
      const t1=co*sg[0]+si*sg[1], t2=co*sg[2]+si*sg[3];
      let g=null;
      for(const q of G){
        if(Math.abs(q.c-c)>1.6) continue;
        let dth=Math.abs(q.th-th); if(dth>Math.PI/2) dth=Math.PI-dth;
        if(dth>0.06) continue;
        g=q; break;
      }
      if(!g){ g={th,co,si,c,t0:Math.min(t1,t2),t1:Math.max(t1,t2)}; G.push(g); }
      else { g.t0=Math.min(g.t0,t1,t2); g.t1=Math.max(g.t1,t1,t2); }
    }
    const pt=(g,t)=>[g.co*t-g.si*g.c, g.si*t+g.co*g.c];
    const big=G.filter(g=>g.t1-g.t0>8);
    for(let a=0;a<big.length;a++) for(let b=a+1;b<big.length;b++){
      const A=big[a], B=big[b];
      let dth=Math.abs(A.th-B.th); if(dth>Math.PI/2) dth=Math.PI-dth;
      if(dth<0.25) continue;
      const den=A.co*B.si-B.co*A.si;
      if(Math.abs(den)<1e-6) continue;
      const cd=A.co*B.co+A.si*B.si;
      const u=(-B.c+A.c*cd)/den, v=-(-A.c+B.c*cd)/den;
      if(u<A.t0-1||u>A.t1+1||v<B.t0-1||v>B.t1+1) continue;
      const e=[pt(A,A.t0),pt(A,A.t1),pt(B,B.t0),pt(B,B.t1)];
      const bx0=Math.min(...e.map(p=>p[0])), bx1=Math.max(...e.map(p=>p[0]));
      const by0=Math.min(...e.map(p=>p[1])), by1=Math.max(...e.map(p=>p[1]));
      const aM2=(bx1-bx0)*(by1-by0)*O.denom*O.denom/1e6;
      if(aM2<(O.cutXMin||3)) continue;
      if((bx1-bx0)>(O.cutXMaxW||48)||(by1-by0)>(O.cutXMaxH||48)) continue;   // a real X box is small
      const i0=Math.max(0,Math.floor(R.grid.X(bx0))), i1=Math.min(W-1,Math.ceil(R.grid.X(bx1)));
      const j0=Math.max(0,Math.floor(R.grid.Y(by1))), j1=Math.min(H-1,Math.ceil(R.grid.Y(by0)));
      let hit=0;
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){ if(fp[j*W+i]){ fp[j*W+i]=0; hit++; } }
      if(hit){ cutDone.push({area:+aM2.toFixed(2), box:[+bx0.toFixed(1),+by0.toFixed(1),+bx1.toFixed(1),+by1.toFixed(1)]}); cutBoxes.push([bx0,by0,bx1,by1]); }
    }
  }
  // a dashed X whose own rectangle holds no room label is a lightwell/shaft: cut just that
  // rectangle out of the kept area, never the whole space that surrounds it
  // a dashed X whose own rectangle carries no room label is a lightwell/shaft. Cut just that
  // rectangle as a deducted hole - never the whole space around it, which holds the rooms.
  const shafts=[];
  if(O.dropCross){
    for(const k of kept){
      if(!k.hasCross||!k.xbox) continue;
      if(k.xlab&&k.xlab.length) continue;
      // grow the X rectangle out to the shaft's own walls: snap each side to the space's box
      // when the gap is a wall thickness, so the hole is the whole strip the sheet draws
      const b={...k.xbox};
      const snapTo=12.0;
      const sx0=Math.min(k.box[0],k.box[1]), sx1=Math.max(k.box[0],k.box[1]);
      const sy0=Math.min(k.box[2],k.box[3]), sy1=Math.max(k.box[2],k.box[3]);
      if(b.x0-sx0>0&&b.x0-sx0<=snapTo) b.x0=sx0;
      if(sx1-b.x1>0&&sx1-b.x1<=snapTo) b.x1=sx1;
      if(b.y0-sy0>0&&b.y0-sy0<=snapTo) b.y0=sy0;
      if(sy1-b.y1>0&&sy1-b.y1<=snapTo) b.y1=sy1;
      const ix=Math.round(R.grid.X((b.x0+b.x1)/2)), iy=Math.round(R.grid.Y((b.y0+b.y1)/2));
      if(ix<0||iy<0||ix>=W||iy>=H||!fp[iy*W+ix]) continue;   // only inside the built footprint
      const area=(b.x1-b.x0)*(b.y1-b.y0)*O.denom*O.denom/1e6;
      holes.push({area, why:'lightwell (dashed X)', pts:[[b.x0,b.y0],[b.x1,b.y0],[b.x1,b.y1],[b.x0,b.y1]]});
      shafts.push({why:'lightwell (dashed X)', area:+area.toFixed(2), box:[b.x0,b.y0,b.x1,b.y1]});
    }
  }
  if(O.bboxClip!==false&&kept.length){
    const m=O.bboxMargin||4.0;
    const kx0=Math.min(...kept.map(k=>Math.min(k.box[0],k.box[1]))), kx1=Math.max(...kept.map(k=>Math.max(k.box[0],k.box[1])));
    const ky0=Math.min(...kept.map(k=>Math.min(k.box[2],k.box[3]))), ky1=Math.max(...kept.map(k=>Math.max(k.box[2],k.box[3])));
    const box=[kx0,kx1,ky1,ky0];
    const bx0=kx0-faceExtent(R,'left',box,m), bx1=kx1+faceExtent(R,'right',box,m);
    const by0=ky0-faceExtent(R,'bottom',box,m), by1=ky1+faceExtent(R,'top',box,m);
    const xs3=[R.grid.X(bx0),R.grid.X(bx1)].sort((a,c)=>a-c), ys3=[R.grid.Y(by0),R.grid.Y(by1)].sort((a,c)=>a-c);
    const i0=Math.max(0,Math.floor(xs3[0])), i1=Math.min(W-1,Math.ceil(xs3[1]));
    const j0=Math.max(0,Math.floor(ys3[0])), j1=Math.min(H-1,Math.ceil(ys3[1]));
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){ if(i<i0||i>i1||j<j0||j>j1) fp[j*W+i]=0; }
    for(let q=holes.length-1;q>=0;q--){ const h=holes[q];
      const hx=(h.pts[0][0]+h.pts[2][0])/2, hy=(h.pts[0][1]+h.pts[2][1])/2;
      if(hx<bx0||hx>bx1||hy<by0||hy>by1) holes.splice(q,1);
    }
  }
  if(O.stairFill){ // stair treads are internal stair: a stair core left out of the footprint is a bay
    // in the outside background with kept area on three of its four sides within a stair's width.
    // Only pixels with three close sides are filled, so an open flight of outside steps stays out.
    const D=Math.max(2,Math.round((O.stairFillD||31)*R.ppm));
    const left=new Int32Array(W*H).fill(-1), right=new Int32Array(W*H).fill(-1);
    for(let j=0;j<H;j++){
      let last=-1;
      for(let i=0;i<W;i++){ const q=j*W+i; if(fp[q]) last=i; else left[q]=last; }
      last=-1;
      for(let i=W-1;i>=0;i--){ const q=j*W+i; if(fp[q]) last=i; else right[q]=last; }
    }
    const up=new Int32Array(W*H).fill(-1), dn=new Int32Array(W*H).fill(-1);
    for(let i=0;i<W;i++){
      let last=-1;
      for(let j=0;j<H;j++){ const q=j*W+i; if(fp[q]) last=j; else up[q]=last; }
      last=-1;
      for(let j=H-1;j>=0;j--){ const q=j*W+i; if(fp[q]) last=j; else dn[q]=last; }
    }
    // the pre-fill bounding box is the outer wall face envelope: the fill may not grow past it,
    // otherwise a stair bay drawn outside the wall would drag the outline out with it
    let e0=1e9,e1=-1e9,f0=1e9,f1=-1e9;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){ if(!fp[j*W+i]) continue;
      if(i<e0)e0=i; if(i>e1)e1=i; if(j<f0)f0=j; if(j>f1)f1=j; }
    const add=new Uint8Array(W*H);
    let filled=0, bx0=1e9,bx1=-1e9,by0=1e9,by1=-1e9;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const q=j*W+i; if(fp[q]) continue;
      let n=0; const open=[];
      if(left[q]>=0 && i-left[q]<=D) n++; else open.push('l');
      if(right[q]>=0 && right[q]-i<=D) n++; else open.push('r');
      if(up[q]>=0 && j-up[q]<=D) n++; else open.push('u');
      if(dn[q]>=0 && dn[q]-j<=D) n++; else open.push('d');
      if(n!==3) continue;
      // the bay must open onto the outer wall face, not into the middle of the plan: an internal
      // stair core is a notch in the boundary, an outside flight along a wall is not
      const o=open[0];
      const atFace=(o==='l')?(i-e0<=D):(o==='r')?(e1-i<=D):(o==='u')?(j-f0<=D):(f1-j<=D);
      if(!atFace) continue;
      if(i<e0||i>e1||j<f0||j>f1) continue;   // stay inside the wall face envelope
      add[q]=1; filled++; if(i<bx0)bx0=i; if(i>bx1)bx1=i; if(j<by0)by0=j; if(j>by1)by1=j; }
    const px2m2=(O.denom*O.denom)/(R.ppm*R.ppm*1e6);
    if(filled){
      fp=E.or(fp,add);
      cutDone.push({bayFill:+(filled*px2m2).toFixed(2), box:[+R.grid.xOf(bx0).toFixed(1),+R.grid.yOf(by1).toFixed(1),+R.grid.xOf(bx1).toFixed(1),+R.grid.yOf(by0)].map(v=>+v.toFixed(1))});
    }
    for(const b of cutBoxes){ // the open-to-sky / outside-stair rectangles stay out
      const i0=Math.max(0,Math.floor(R.grid.X(b[0]))), i1=Math.min(W-1,Math.ceil(R.grid.X(b[2])));
      const j0=Math.max(0,Math.floor(R.grid.Y(b[3]))), j1=Math.min(H-1,Math.ceil(R.grid.Y(b[1])));
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++) fp[j*W+i]=0;
    }
  }
  if(O.wallFaceCap){ // floor area is measured to the outer face of the wall that bounds the rooms:
    // anything the footprint still carries beyond that face (an external stair along the wall, a
    // parapet line) is cleared, so the outline runs on the wall and not on the plot line
    const wt=Math.round((O.wallTouch||3)*R.ppm)+1;
    let rx0=1e9,rx1=-1e9,ry0=1e9,ry1=-1e9;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){ if(!keep[j*W+i]) continue;
      if(i<rx0)rx0=i; if(i>rx1)rx1=i; if(j<ry0)ry0=j; if(j>ry1)ry1=j; }
    if(rx1>rx0){
      rx0-=wt; rx1+=wt; ry0-=wt; ry1+=wt;
      for(let j=0;j<H;j++)for(let i=0;i<W;i++){
        if(i<rx0||i>rx1||j<ry0||j>ry1) fp[j*W+i]=0;
      }
    }
  }
  if(O.wallPairCap){ // the outline is the building's wall, not the plot line. Walls on these sheets
    // are a pair of lines 1 to 2.2 mm apart; take the innermost such pair on each side and clear
    // whatever the footprint still carries between its outer face and the panel frame.
    const Rg=R.region||null;
    if(Rg){
      const vert=[], horz=[];
      for(const sg of (R.segs||[])){
        const dx=Math.abs(sg[2]-sg[0]), dy=Math.abs(sg[3]-sg[1]);
        if(dx<0.6&&dy>12) vert.push((sg[0]+sg[2])/2);
        if(dy<0.6&&dx>12) horz.push((sg[1]+sg[3])/2);
      }
      const uniq=a=>[...new Set(a.map(v=>+v.toFixed(1)))].sort((x,y)=>x-y);
      const VX=uniq(vert), HY=uniq(horz);
      const pairFace=(list,frame,inner)=>{
        const cand=list.filter(c=>Math.abs(c-frame)<=22);
        const asc=cand.slice().sort((a,b)=>a-b);
        for(let i=0;i+1<asc.length;i++){ const d=asc[i+1]-asc[i]; if(d>=1.0&&d<=2.2) return asc[i+1]; }
        return null;
      };
      const fL=pairFace(VX,R.grid.xOf(e0),true), fR=pairFace(VX,R.grid.xOf(e1),false);
      const fT=pairFace(HY,R.grid.yOf(f1),true), fB=pairFace(HY,R.grid.yOf(f0),false);
      for(let j=0;j<H;j++)for(let i=0;i<W;i++){
        const x=R.grid.xOf(i), y=R.grid.yOf(j);
        if(fL!=null&&x<fL-0.3){ fp[j*W+i]=0; continue; }
        if(fR!=null&&x>fR+0.3){ fp[j*W+i]=0; continue; }
        if(fT!=null&&y<fT-0.3){ fp[j*W+i]=0; continue; }
        if(fB!=null&&y>fB+0.3){ fp[j*W+i]=0; continue; }
      }
      cutDone.push({wallPair:{L:fL,R:fR,T:fT,B:fB}});
    }
  }
  const ptsPx=E.traceOutline(fp,W,H);
  const pts=ptsPx.map(([x,y])=>[R.grid.xOf(x),R.grid.yOf(y)]);
  const simp=squarify(snap(E.simplify(pts,0.45),0.35),O.chamferMax||6.0);
  const holeSimp=holes.map(h=>({area:h.area, why:h.why, pts:snap(E.simplify(h.pts,0.45),0.35)}));
  const gross=Math.abs(E.polyArea(simp))*O.denom*O.denom/1e6;
  const ded=holeSimp.reduce((a,h)=>a+Math.abs(E.polyArea(h.pts))*O.denom*O.denom/1e6,0);
  return {keep,fp,simp,holeSimp,gross,ded,net:gross-ded,kept,dropped,shafts,cutDone};
}
// replace short 45-degree chamfers with the square corner they cut off
function squarify(pts,tol){
  let out=pts.map(p=>[p[0],p[1]]);
  for(let pass=0;pass<3;pass++){
    const res=[]; let changed=false;
    for(let i=0;i<out.length;i++){
      const p=out[(i-1+out.length)%out.length], v=out[i], n=out[(i+1)%out.length];
      const l1=Math.hypot(v[0]-p[0],v[1]-p[1]), l2=Math.hypot(n[0]-v[0],n[1]-v[1]);
      if(l1>tol||l2>tol){ res.push(v); continue; }
      const c1=[n[0],p[1]], c2=[p[0],n[1]];
      const d1=Math.hypot(v[0]-c1[0],v[1]-c1[1]), d2=Math.hypot(v[0]-c2[0],v[1]-c2[1]);
      const c=d1<=d2?c1:c2, d=Math.min(d1,d2);
      const axisP=Math.abs(p[1]-c[1])<1e-6||Math.abs(p[0]-c[0])<1e-6;
      const axisN=Math.abs(n[1]-c[1])<1e-6||Math.abs(n[0]-c[0])<1e-6;
      if(d<=tol*0.6&&axisP&&axisN){ res.push(c); changed=true; }
      else res.push(v);
    }
    out=res;
    if(!changed) break;
  }
  return out;
}
// how far the wall band runs outward from a face of the kept rooms, in mm (median over samples)
function faceExtent(R, side, box, maxMM){
  const {W,H,wallU,grid,ppm}=R;
  const [x0,x1,y1,y0]=box;   // box order: minX,maxX,maxY,minY
  const n=24, out=[];
  const maxPx=Math.round((maxMM||6)*ppm), gapMax=Math.max(1,Math.round(1.2*ppm));
  for(let s=0;s<n;s++){
    const t=(s+0.5)/n;
    if(side==='bottom'||side==='top'){
      const i=Math.round(grid.X(x0+(x1-x0)*t)); if(i<0||i>=W) continue;
      const j=Math.round(grid.Y(side==='bottom'?y0:y1));
      const dir=side==='bottom'?1:-1;
      let last=0, gap=0;
      for(let d=1;d<=maxPx;d++){ const jj=j+dir*d; if(jj<0||jj>=H) break;
        if(wallU[jj*W+i]){ last=d; gap=0; } else { if(++gap>gapMax) break; } }
      out.push(last/ppm);
    } else {
      const j=Math.round(grid.Y(y0+(y1-y0)*t)); if(j<0||j>=H) continue;
      const i=Math.round(grid.X(side==='left'?x0:x1));
      const dir=side==='left'?-1:1;
      let last=0, gap=0;
      for(let d=1;d<=maxPx;d++){ const ii=i+dir*d; if(ii<0||ii>=W) break;
        if(wallU[j*W+ii]){ last=d; gap=0; } else { if(++gap>gapMax) break; } }
      out.push(last/ppm);
    }
  }
  if(!out.length) return 2;
  out.sort((a,b)=>a-b);
  const med=out[Math.floor(out.length/2)];
  return Math.max(0.8, Math.min(maxMM||6, med));
}
function snap(pts,tol){ // snap near-axis edges to exact axis, and near-equal coordinates together
  const out=pts.map(p=>[p[0],p[1]]);
  for(let i=0;i<out.length;i++){
    const a=out[i], b=out[(i+1)%out.length];
    if(Math.abs(b[1]-a[1])<tol){ const m=(a[1]+b[1])/2; a[1]=m; b[1]=m; }
    if(Math.abs(b[0]-a[0])<tol){ const m=(a[0]+b[0])/2; a[0]=m; b[0]=m; }
  }
  // merge collinear consecutive
  const res=[];
  for(let i=0;i<out.length;i++){
    const p=out[i];
    if(res.length>=2){
      const a=res[res.length-2], b=res[res.length-1];
      const cross=(b[0]-a[0])*(p[1]-b[1])-(b[1]-a[1])*(p[0]-b[0]);
      const same=Math.abs(cross)<1e-6;
      if(same){ res[res.length-1]=p; continue; }
    }
    res.push(p);
  }
  return res;
}
