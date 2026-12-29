const pngWrite=()=>{};

// ---------- raster helpers ----------
export function makeGrid(bbox, ppm){
  const w=Math.ceil((bbox.x1-bbox.x0)*ppm), h=Math.ceil((bbox.y1-bbox.y0)*ppm);
  return {w,h,ppm,bbox, X:x=>(x-bbox.x0)*ppm, Y:y=>(bbox.y1-y)*ppm,
          xOf:i=>bbox.x0+(i+0.5)/ppm, yOf:j=>bbox.y1-(j+0.5)/ppm};
}
export function rasterSegs(grid, segs){
  const {w,h}=grid, m=new Uint8Array(w*h);
  const set=(x,y)=>{const xi=x|0, yi=y|0; if(xi>=0&&xi<w&&yi>=0&&yi<h)m[yi*w+xi]=1;};
  for(const s of segs){
    const x0=grid.X(s[0]),y0=grid.Y(s[1]),x1=grid.X(s[2]),y1=grid.Y(s[3]);
    const dx=x1-x0,dy=y1-y0,n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))));
    for(let i=0;i<=n;i++) set(x0+dx*i/n, y0+dy*i/n);
  }
  return m;
}
export function rasterPolys(grid, polys){
  const {w,h}=grid, m=new Uint8Array(w*h);
  for(const p of polys){
    if(!p.fill) continue;
    const pts=p.pts.map(q=>[grid.X(q.x),grid.Y(q.y)]);
    let minY=1e18,maxY=-1e18;
    for(const q of pts){ if(q[1]<minY)minY=q[1]; if(q[1]>maxY)maxY=q[1]; }
    for(let yy=Math.max(0,Math.floor(minY)); yy<=Math.min(h-1,Math.ceil(maxY)); yy++){
      const yc=yy+0.5, xs=[];
      for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[(i+1)%pts.length];
        if((a[1]<=yc&&b[1]>yc)||(b[1]<=yc&&a[1]>yc)) xs.push(a[0]+(yc-a[1])/(b[1]-a[1])*(b[0]-a[0])); }
      xs.sort((p,q)=>p-q);
      for(let k=0;k+1<xs.length;k+=2){
        const xa=Math.max(0,Math.round(xs[k])), xb=Math.min(w-1,Math.round(xs[k+1]));
        for(let xx=xa;xx<=xb;xx++) m[yy*w+xx]=1;
      }
    }
  }
  return m;
}
// distance to nearest set cell (0 outside grid treated as background)
export function distToSet(mask,w,h,inside){
  const INF=1e9, d=new Float32Array(w*h);
  for(let i=0;i<w*h;i++) d[i]= mask[i]?0:INF;
  const w1=1.0, w2=Math.SQRT2;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x; if(d[i]===0)continue;
    let v=d[i];
    if(x>0)v=Math.min(v,d[i-1]+w1);
    if(y>0)v=Math.min(v,d[i-w]+w1);
    if(x>0&&y>0)v=Math.min(v,d[i-w-1]+w2);
    if(x<w-1&&y>0)v=Math.min(v,d[i-w+1]+w2);
    d[i]=v;
  }
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){
    const i=y*w+x; if(d[i]===0)continue;
    let v=d[i];
    if(x<w-1)v=Math.min(v,d[i+1]+w1);
    if(y<h-1)v=Math.min(v,d[i+w]+w1);
    if(x<w-1&&y<h-1)v=Math.min(v,d[i+w+1]+w2);
    if(x>0&&y<h-1)v=Math.min(v,d[i+w-1]+w2);
    d[i]=v;
  }
  return d;
}
export function dilate(mask,w,h,rpx){
  const d=distToSet(mask,w,h); const out=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++) out[i]= d[i]<=rpx?1:0;
  return out;
}
export function erode(mask,w,h,rpx){
  const inv=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++) inv[i]=mask[i]?0:1;
  const d=distToSet(inv,w,h); const out=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++) out[i]= (mask[i]&&d[i]>rpx)?1:0;
  return out;
}
export function closing(mask,w,h,rpx){ return erode(dilate(mask,w,h,rpx),w,h,rpx); }
export function opening(mask,w,h,rpx){ return dilate(erode(mask,w,h,rpx),w,h,rpx); }
export function invert(mask){ const o=new Uint8Array(mask.length); for(let i=0;i<mask.length;i++)o[i]=mask[i]?0:1; return o; }
export function and(a,b){ const o=new Uint8Array(a.length); for(let i=0;i<a.length;i++)o[i]=(a[i]&&b[i])?1:0; return o; }
export function or(a,b){ const o=new Uint8Array(a.length); for(let i=0;i<a.length;i++)o[i]=(a[i]||b[i])?1:0; return o; }
export function minus(a,b){ const o=new Uint8Array(a.length); for(let i=0;i<a.length;i++)o[i]=(a[i]&&!b[i])?1:0; return o; }

export function components(mask,w,h){
  const lab=new Int32Array(w*h).fill(-1);
  const comps=[]; const stack=new Int32Array(w*h);
  for(let i=0;i<w*h;i++){
    if(!mask[i]||lab[i]>=0)continue;
    const id=comps.length; let sp=0; stack[sp++]=i; lab[i]=id;
    let area=0, touch=false, sx=0, sy=0;
    const minx=[1e9],maxx=[-1e9],miny=[1e9],maxy=[-1e9];
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    while(sp>0){
      const c=stack[--sp]; const cx=c%w, cy=(c-cx)/w;
      area++; sx+=cx; sy+=cy;
      if(cx===0||cy===0||cx===w-1||cy===h-1) touch=true;
      if(cx<x0)x0=cx; if(cx>x1)x1=cx; if(cy<y0)y0=cy; if(cy>y1)y1=cy;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        const nx=cx+dx, ny=cy+dy;
        if(nx<0||ny<0||nx>=w||ny>=h)continue;
        const ni=ny*w+nx;
        if(mask[ni]&&lab[ni]<0){lab[ni]=id; stack[sp++]=ni;}
      }
    }
    comps.push({id,area,touch,x0,x1,y0,y1,cx:sx/area,cy:sy/area});
  }
  return {lab,comps};
}
export function fillHoles(mask,w,h){
  // everything not reachable from border through 0 cells becomes 1
  const reach=new Uint8Array(w*h); const st=new Int32Array(w*h); let sp=0;
  const push=(i)=>{ if(!mask[i]&&!reach[i]){reach[i]=1; st[sp++]=i;} };
  for(let x=0;x<w;x++){ push(x); push((h-1)*w+x); }
  for(let y=0;y<h;y++){ push(y*w); push(y*w+w-1); }
  while(sp>0){ const c=st[--sp]; const cx=c%w, cy=(c-cx)/w;
    if(cx>0)push(c-1); if(cx<w-1)push(c+1); if(cy>0)push(c-w); if(cy<h-1)push(c+w); }
  const out=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++) out[i]= (mask[i]||!reach[i])?1:0;
  return out;
}
// boundary trace of a binary mask: Moore-neighbour tracing over the largest component
export function traceOutline(mask,w,h){
  const {lab,comps}=components(mask,w,h);
  if(!comps.length) return [];
  let best=comps[0]; for(const c of comps) if(c.area>best.area) best=c;
  // find start: topmost-leftmost pixel of that component
  let sy=1e9, sx=1e9;
  for(let i=0;i<w*h;i++){ if(lab[i]!==best.id) continue; const x=i%w, y=(i-x)/w;
    if(y<sy||(y===sy&&x<sx)){ sy=y; sx=x; } }
  const nb=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  const get=(x,y)=> (x<0||y<0||x>=w||y>=h)?0:(lab[y*w+x]===best.id?1:0);
  const pts=[]; let cx=sx, cy=sy, dir=6; // came from above (dir pointing to previous)
  const startX=sx, startY=sy;
  let guard=0;
  do{
    pts.push([cx+0.5,cy+0.5]);
    let found=false;
    // search neighbours starting from (dir+6)%8 going counter-clockwise
    for(let k=0;k<8;k++){
      const d=(dir+6+k)%8;
      const nx=cx+nb[d][0], ny=cy+nb[d][1];
      if(get(nx,ny)){ cx=nx; cy=ny; dir=d; found=true; break; }
    }
    if(!found) break;
    if(++guard>4e6) break;
  } while(!(cx===startX&&cy===startY));
  return pts;
}
export function polyArea(pts){ let a=0; for(let i=0;i<pts.length;i++){ const p=pts[i], q=pts[(i+1)%pts.length]; a+=p[0]*q[1]-q[0]*p[1]; } return a/2; }
export function simplify(pts, tol){
  // Douglas-Peucker on closed polygon
  if(pts.length<5) return pts;
  const n=pts.length;
  let maxD=-1, idx=0;
  const p0=pts[0];
  for(let i=1;i<n;i++){ const d=Math.hypot(pts[i][0]-p0[0],pts[i][1]-p0[1]); if(d>maxD){maxD=d;idx=i;} }
  const A=pts.slice(0,idx+1), B=pts.slice(idx).concat([pts[0]]);
  const dp=(arr)=>{
    if(arr.length<3) return arr;
    const a=arr[0], b=arr[arr.length-1];
    const dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy)||1e-9;
    let best=-1, bi=-1;
    for(let i=1;i<arr.length-1;i++){
      const d=Math.abs((arr[i][0]-a[0])*dy-(arr[i][1]-a[1])*dx)/L;
      if(d>best){best=d;bi=i;}
    }
    if(best<=tol) return [a,b];
    return dp(arr.slice(0,bi+1)).slice(0,-1).concat(dp(arr.slice(bi)));
  };
  const out=dp(A).slice(0,-1).concat(dp(B).slice(0,-1));
  return out;
}
export function saveMask(path, mask, w, h, over){ // over: optional Uint8Array to tint red
  const rgb=new Uint8Array(w*h*3);
  for(let i=0;i<w*h;i++){
    let v=255;
    if(over&&over[i]) { rgb[i*3]=255; rgb[i*3+1]=0; rgb[i*3+2]=0; continue; }
    if(mask[i]) v=0;
    rgb[i*3]=v; rgb[i*3+1]=v; rgb[i*3+2]=v;
  }
  pngWrite(path,w,h,rgb);
}

// BFS growth from `seed` through `medium` cells, at most rpx steps (4-connected)
export function growGeodesic(seed, medium, w, h, rpx){
  const out=new Uint8Array(w*h);
  const dist=new Int32Array(w*h).fill(-1);
  const q=new Int32Array(w*h); let qh=0, qt=0;
  for(let i=0;i<w*h;i++) if(seed[i]){ dist[i]=0; out[i]=1; q[qt++]=i; }
  while(qh<qt){
    const c=q[qh++]; const d=dist[c];
    if(d>=rpx) continue;
    const cx=c%w, cy=(c-cx)/w;
    const nb=[cx>0?c-1:-1, cx<w-1?c+1:-1, cy>0?c-w:-1, cy<h-1?c+w:-1];
    for(const n of nb){
      if(n<0||dist[n]>=0) continue;
      if(!medium[n]&&!seed[n]) continue;
      dist[n]=d+1; out[n]=1; q[qt++]=n;
    }
  }
  return out;
}
