/* Kuwaiti municipality sheets carry the floor in Arabic as often as in
   English: المسقط/المخطط/المساقط + الطابق/الدور + الأرضي/الأول/الثاني/السطح/
   البدروم/السرداب. Both are read the same way. */
import {readFloor} from './floor2.js';

const FLOORS=[[/BASEMENT|بدروم|سرداب|قبو/i,'BASEMENT'],
              [/GROUND|G\.FLOOR|أرضي|الارضى|الأرضي/i,'GROUND'],
              [/FIRST|1st|FIrst|أول|اول|الأول|الاول/i,'FIRST'],
              [/SECOND|2nd|ثاني|الثاني/i,'SECOND'],
              [/ROOF|سطح|السطح/i,'ROOF']];
const TITLE_AR=/مخطط|مسقط|مساقط/;
const TITLE_EN=/PLAN|AREA/i;
const ROOM=/BED|BATH|SITTING|DEWANIYA|KITCHEN|MAID|LAUNDRY|STORE|MECH|MUGALLAT|WASH|DRIVER|PANTRY|RECEPTION|DINING|OPEN TO SKY|GARDEN|YARD/i;
export function floorOf(s){
  if(!TITLE_EN.test(s)&&!TITLE_AR.test(s)) return null;
  if(/SITE|SIET|LOCATION|FENCE|KEY|FLOOR\s*12|TOTAL|موقع|مفتاح/i.test(s)) return null;
  for(const [re,n] of FLOORS) if(re.test(s)) return n;
  return null;
}
export function legacyPanels(doc,opts={}){
  const segs=doc.segs||[];
  const gap=opts.gap||80, minSegs=opts.minSegs||600;
  const labels=(doc.texts||[]).filter(t=>t&&isFinite(t.x)&&isFinite(t.y)&&ROOM.test(String(t.text)));
  const ys0=labels.map(t=>t.y).sort((a,b)=>a-b);
  const medY=ys0.length?ys0[Math.floor(ys0.length/2)]:0;
  const rowLabels=labels.filter(t=>Math.abs(t.y-medY)<70);
  const rows=[{y:medY,items:rowLabels}];
  const spans=new Map();
  for(const s of segs){
    if(Math.abs(s[1]-s[3])>1.0) continue;
    const len=Math.abs(s[0]-s[2]);
    if(len<140||len>340) continue;
    const k=Math.round(Math.min(s[0],s[2])/3)*3+'|'+Math.round(Math.max(s[0],s[2])/3)*3;
    if(!spans.has(k)) spans.set(k,{x0:Math.min(s[0],s[2]),x1:Math.max(s[0],s[2]),ys:[]});
    spans.get(k).ys.push(s[1]);
  }
  const spanList=[...spans.values()];
  const width=189.7;
  const titles=(doc.texts||[]).filter(t=>t&&isFinite(t.x)&&isFinite(t.y)&&floorOf(String(t.text)));
  const out=[];
  for(const r of rows){
    if(r.items.length<3) continue;
    r.y=r.items.reduce((a,t)=>a+t.y,0)/r.items.length;
    r.items.sort((a,b)=>a.x-b.x);
    const clusters=[]; let cur=[];
    for(const t of r.items){
      const prev=cur.length?cur[cur.length-1].x:null;
      if(cur.length&&prev!==null&&t.x-prev>gap){ clusters.push(cur); cur=[]; }
      cur.push(t);
    }
    if(cur.length) clusters.push(cur);
    for(const c of clusters){
      if(c.length<2) continue;
      if(new Set(c.map(t=>String(t.text).trim().toUpperCase())).size<3) continue;
      const cx0=c[0].x, cx1=c[c.length-1].x, cc=(cx0+cx1)/2;
      const cands2=spanList.filter(s=>cc>=s.x0-20&&cc<=s.x1+20&&s.x1-s.x0>=120&&s.x1-s.x0<=260)
        .sort((a,b)=>(a.x1-a.x0)-(b.x1-b.x0));
      const match=cands2[0];
      let x0, x1;
      if(match&&match.x1-match.x0>=120){ x0=match.x0; x1=match.x1; }
      else { const need=Math.max(width,(cx1-cx0)+40); x0=cc-need/2; x1=cc+need/2; }
      let y0, y1;
      const cy=c.reduce((a,t)=>a+t.y,0)/c.length;
      const allYs=[]; for(const sp of spanList) for(const v of sp.ys) allYs.push(v);
      const near=allYs.filter(v=>Math.abs(v-cy)<80);
      const own=match?match.ys.filter(v=>Math.abs(v-cy)<70):[];
      let complete=false;
      if(own.length>=2){ y0=Math.min(...own)-2; y1=Math.max(...own)+2; complete=true; }
      else { const ys=c.map(t=>t.y); y0=Math.min(...ys)-55; y1=Math.max(...ys)+55; }
      const inside=segs.filter(s=>{ const mx=(s[0]+s[2])/2, my=(s[1]+s[3])/2;
        return mx>=x0&&mx<=x1&&my>=y0&&my<=y1; });
      if(inside.length<minSegs) { if(typeof process!=="undefined"&&process.env&&process.env.PDBG) console.log('skip low segs',cx0.toFixed(0),cx1.toFixed(0),inside.length); continue; }
      let best=null,bs=-1;
      for(const t of titles){ if(t.x<x0||t.x>x1||t.y<y0-45||t.y>y1+45) continue;
        const s=String(t.text), sc=(/PLAN/i.test(s)?2:0)+(/AREA/i.test(s)?0:1);
        if(sc>bs){ bs=sc; best=t; } }
      if(!match) continue;
      out.push({complete, floor:best?floorOf(String(best.text)):null, title:best?String(best.text).slice(0,26):'',
                region:{x0,x1,y0,y1}, segs:inside.length});
    }
  }
  const best=new Map();
  for(const p of out){
    const k=Math.round(p.region.x0/6)+'|'+Math.round(p.region.x1/6);
    const cur=best.get(k);
    if(!cur||p.segs>cur.segs) best.set(k,p);
  }
  out.length=0; out.push(...best.values());
  out.sort((a,b)=>a.region.x0-b.region.x0);
  { const pairs=[];
    for(const sp of spanList){
      if(sp.ys.length<2) continue;
      const lo=Math.min(...sp.ys), hi=Math.max(...sp.ys), h=hi-lo;
      if(h>105&&h<140) pairs.push([lo,hi,h]);
    }
    if(pairs.length){
      pairs.sort((a,b)=>a[2]-b[2]);
      const row=pairs[Math.floor(pairs.length/2)];
      for(const p of out){ p.region.y0=row[0]-2; p.region.y1=row[1]+2; }
    } }
  { const good=out.filter(p=>p.complete);
    for(const p of out){ if(p.complete||!good.length) continue;
      let best=null,bd=1e9;
      for(const g2 of good){ const d=Math.abs((g2.region.x0+g2.region.x1)/2-(p.region.x0+p.region.x1)/2); if(d<bd){bd=d;best=g2;} }
      if(best){ p.region.y0=best.region.y0; p.region.y1=best.region.y1; }
    } }
  if(out.length>2){
    out.sort((a,b)=>a.region.x0-b.region.x0);
    const gaps=[]; for(let i=1;i<out.length;i++) gaps.push(out[i].region.x0-out[i-1].region.x0);
    const g=gaps.slice().sort((a,b)=>a-b)[Math.floor(gaps.length/2)]||0;
    const keep=out.filter((p,i)=>{
      const left=i>0?p.region.x0-out[i-1].region.x1:Infinity;
      const right=i<out.length-1?out[i+1].region.x0-p.region.x1:Infinity;
      return Math.min(left,right)<=g*2.5;
    });
    if(keep.length>=3){ out.length=0; out.push(...keep); }
  }
  let named=out.filter(p=>p.floor);
  if(!named.length){
    const byFloor=new Map();
    for(const t of titles.slice().sort((a,b)=>a.x-b.x)){
      const f=floorOf(String(t.text));
      if(f&&!byFloor.has(f)) byFloor.set(f,{f,x:t.x});
    }
    const order=[...byFloor.values()].sort((a,b)=>a.x-b.x);
    const plans=out.slice().sort((a,b)=>a.region.x0-b.region.x0);
    if(order.length>=3&&plans.length>=order.length){
      for(let i=0;i<order.length;i++){ plans[i].floor=order[i].f; plans[i].title='(column order) '+order[i].f; }
      named=out.filter(p=>p.floor);
    }
  }
  if(named.length>=2){
    for(const u of out.filter(p=>!p.floor)){
      let best=null,bd=1e9;
      for(const n of named){ const d=Math.abs((n.region.x0+n.region.x1)/2-(u.region.x0+u.region.x1)/2); if(d<bd){bd=d;best=n;} }
      if(best&&bd<400){ u.floor=best.floor; u.title='(order) '+best.title; }
    }
  }
  for(const p of out) if(!p.floor) p.floor='?';
  return out;
}

function cleanTitle(t){ return String((t&&t.text)||'').replace(/\\\\?A\d;/g,'').replace(/%[^;]*;/g,''); }

/* Panels from the drawing's own floor titles.
   Room names in a municipality plan are drawn as strokes, not text, so there is nothing to cluster there.
   The floor titles are real text, one under each plan: take the FLOOR PLAN titles (never FLOOR AREA PLAN),
   find the row of plans as the densest band of segments, then grow each title sideways until the white
   gap that separates one plan from the next. */

/* Some sheets print every floor title in one header strip at the top of the
   sheet, with the plans below it. There the title is not inside its plan, so
   the usual path cannot place it. This path reads the header row, splits the
   drawing below it into columns by the long vertical lines, and gives each
   title the column its x falls in; the frame is that column's own plot border
   (the bounding box of the drawing inside the column). */
function headerRowPanels(doc, named){
  const segs=doc.segs||[];
  const DBG=(typeof process!=='undefined'&&process.env&&process.env.DBG);
  if(DBG) console.error('HRP enter named',named.length);
  if(!segs.length||!named.length) return [];
  const ys=named.map(t=>t.y).sort((a,b)=>a-b);
  const rowTop=ys[0], rowBot=ys[ys.length-1];
  if(rowBot-rowTop>110){ if(DBG)console.error('HRP not-one-row',rowTop,rowBot); return []; }
  let yMax=-Infinity;
  for(const g of segs){ if(g[1]>yMax)yMax=g[1]; if(g[3]>yMax)yMax=g[3]; }
  if(!(yMax>rowBot+40)){ if(DBG)console.error('HRP yMax',yMax,rowBot); return []; }
  /* column edges: the long vertical lines below the header row */
  const xs=[];
  for(const g of segs){
    if(Math.abs(g[2]-g[0])>0.6) continue;
    const len=Math.abs(g[3]-g[1]);
    if(len<80) continue;
    if(Math.max(g[1],g[3])<rowBot) continue;
    xs.push(g[0]);
  }
  if(xs.length<4){ if(DBG)console.error('HRP xs',xs.length); return []; }
  if(DBG)console.error('HRP xs ok',xs.length);
  xs.sort((a,b)=>a-b);
  const edges=[];
  for(const x of xs){ if(!edges.length||x-edges[edges.length-1]>8) edges.push(x); }
  if(edges.length<3){ if(DBG)console.error('HRP edges',edges.length); return []; }
  /* one title per floor is enough to place that floor, and each title costs a
     flood search, so the page stays quick on sheets with many title matches */
  const byFloor=new Map();
  for(const t of named) if(!byFloor.has(t.floor)) byFloor.set(t.floor,t);
  /* one band flood for the whole plans area */
  let BAND_ROOMS=null;
  try{
    let sx0=Infinity,sx1=-Infinity;
    for(const g of segs){ sx0=Math.min(sx0,g[0],g[2]); sx1=Math.max(sx1,g[0],g[2]); }
    const band={x0:sx0,x1:sx1,y0:rowBot+4,y1:yMax+2};
    const RB=readFloor(doc,band,{denom:100});
    BAND_ROOMS=(RB.regions||[]).filter(r=>r.closed&&r.box&&r.areaM2>4&&r.roomLbl&&r.roomLbl.length&&!(r.outLbl&&r.outLbl.length));
    if(typeof process!=='undefined'&&process.env&&process.env.DBG){
      console.error('BAND win',[band.x0,band.x1,band.y0,band.y1].map(Math.round).join(','),'regions',(RB.regions||[]).length,'rooms',BAND_ROOMS.length);
      console.error('BAND rooms',JSON.stringify(BAND_ROOMS.slice(0,12).map(r=>[Math.round(r.areaM2),(r.box||[]).map(Math.round).join('x'),(r.roomLbl||[])[0]])));
    }
  }catch(e){ if(typeof process!=='undefined'&&process.env&&process.env.DBG) console.error('BAND ERR',e.message); BAND_ROOMS=[]; }
  /* the plans row: below the header the drawing is dense for the height of one
     row of plans, then thin. Bound the search windows to it, so a column does
     not reach the title block at the bottom of the sheet. */
  let planY0=rowBot+4, planY1=yMax+2;
  {
    const BIN=2, nb=Math.ceil((yMax-rowBot)/BIN);
    const dens=new Float64Array(nb);
    for(const g of segs){
      const my=(g[1]+g[3])/2;
      if(my<rowBot||my>yMax) continue;
      dens[Math.min(nb-1,Math.floor((my-rowBot)/BIN))]++;
    }
    let mx=0; for(const v of dens) if(v>mx) mx=v;
    const th=mx*0.15;
    let bestS=-1,bestE=-1,s=-1;
    for(let i=0;i<nb;i++){
      if(dens[i]>=th){ if(s<0) s=i; }
      else { if(s>=0){ if(bestE<0||i-s>bestE-bestS){bestS=s;bestE=i;} s=-1; } }
    }
    if(s>=0&&(bestE<0||nb-s>bestE-bestS)){bestS=s;bestE=nb;}
    if(bestE>bestS+10){ planY0=rowBot+bestS*BIN-4; planY1=rowBot+bestE*BIN+4; }
    /* the rooms found by the band flood know where the plans are: use their
       own vertical extent when there are enough of them */
    if(BAND_ROOMS&&BAND_ROOMS.length>=4){
      let ry0=Infinity,ry1=-Infinity;
      for(const r of BAND_ROOMS){
        ry0=Math.min(ry0,Math.min(r.box[2],r.box[3]));
        ry1=Math.max(ry1,Math.max(r.box[2],r.box[3]));
      }
      if(ry1>ry0+40){ planY0=ry0-10; planY1=ry1+10; }
    }
    if(DBG) console.error('PLANROW',Math.round(planY0),Math.round(planY1));
  }
  const out=[];
  for(const t of [...byFloor.values()]){
    let i=0;
    for(let k=0;k<edges.length-1;k++){ if(t.x>=edges[k]-30&&t.x<=edges[k+1]+30){ i=k; break; } }
    const x0=edges[i]-6, x1=edges[Math.min(i+1,edges.length-1)]+6;
    const y0=rowBot+4, y1=yMax+2;
    if(x1-x0<60||y1-y0<60) continue;
    /* the plot border: the drawing's own extent inside the column */
    let bx0=Infinity,bx1=-Infinity,by0=Infinity,by1=-Infinity,n=0;
    for(const g of segs){
      const mx=(g[0]+g[2])/2, my=(g[1]+g[3])/2;
      if(mx<x0||mx>x1||my<y0||my>y1) continue;
      bx0=Math.min(bx0,g[0],g[2]); bx1=Math.max(bx1,g[0],g[2]);
      by0=Math.min(by0,g[1],g[3]); by1=Math.max(by1,g[1],g[3]); n++;
    }
    if(DBG) console.error('HRP title',t.floor,'col',[x0,x1,y0,y1].map(Math.round).join(','),'n',n,'box',[bx0,bx1,by0,by1].map(Math.round).join(','));
    if(n<50||!(bx1>bx0)||!(by1>by0)) continue;
    /* The region window is not the plan. Flood the column inside the plans row
       and keep the closed component nearest this floor's title whose area is a
       plausible floor plate (40-800 m2) - that excludes both a single room and
       the plot frame, and the window stops being an input. */
    let rx0=bx0,rx1=bx1,ry0=by0,ry1=by1,frameM2=null;
    try{
      const win={x0:x0-80,x1:x1+80,y0:planY0,y1:planY1};
      const R2=readFloor(doc,win,{denom:100});
      /* The region is the plan's own extent: the bounding box of the closed,
         labelled rooms the column holds. No pad to tune - the rooms say where
         the plan starts and stops. */
      const parts=(R2.regions||[]).filter(r=>r.closed&&r.box&&r.roomLbl&&r.roomLbl.length&&r.areaM2>=6&&r.areaM2<=900);
      if(DBG) console.error('CANDS',t.floor,JSON.stringify(parts.map(r=>[+r.areaM2.toFixed(1),(r.roomLbl||[])[0]]).sort((a,b)=>b[0]-a[0]).slice(0,10)));
      if(parts.length){
        frameM2=+parts.reduce((a,b)=>a+b.areaM2,0).toFixed(1);
        const px0=Math.min(...parts.map(r=>Math.min(r.box[0],r.box[1]))), px1=Math.max(...parts.map(r=>Math.max(r.box[0],r.box[1])));
        const py0=Math.min(...parts.map(r=>Math.min(r.box[2],r.box[3]))), py1=Math.max(...parts.map(r=>Math.max(r.box[2],r.box[3])));
        rx0=px0-10; rx1=px1+10; ry0=Math.max(py0-10,planY0); ry1=py1+10;
      }
    }catch(e){ if(DBG) console.error('PICK ERR',t.floor,e.message); }
    bx0=rx0; bx1=rx1; by0=ry0; by1=ry1;
    /* a legend or table box is not a plan: it carries no room labels, and it is
       small beside the column it sits in */
    const ROOMRE=/BED|BATH|SITTING|DEWANIYA|KITCHEN|MAID|LAUNDRY|STORE|MECH|WASH|DRIVER|PANTRY|RECEPTION|DINING|HALL|LIVING|GYM|POOL|غرفة|حمام|مطبخ|مجلس|ديوانية|صالة|مخزن|غسيل|سائق|مسبح/i;
    const labels=(doc.texts||[]).filter(x=>x&&isFinite(x.x)&&x.x>=bx0-4&&x.x<=bx1+4&&x.y>=by0-4&&x.y<=by1+4&&ROOMRE.test(String(x.text)));
    const frameArea=(bx1-bx0)*(by1-by0);
    const colArea=(x1-x0)*(y1-y0);
    if(typeof process!=='undefined'&&process.env&&process.env.DBG)
      console.error('PANEL',t.floor,'col',[x0,x1,y0,y1].map(Math.round).join(','),'frame',[bx0,bx1,by0,by1].map(Math.round).join(','),
        'labels',labels.length,'ratio',(frameArea/colArea).toFixed(3));
    if(!labels.length){
      /* a floor title with nothing readable under it is refused, never dropped:
         a missing row reads as "this drawing has no such floor" */
      out.push({floor:t.floor,title:t.s.slice(0,40),t:t,complete:true,segs:n,
                degenerate:'no room labels could be read inside this floor title\'s column'});
      continue;
    }
    if(frameArea<colArea*0.06){
      out.push({floor:t.floor,title:t.s.slice(0,40),t:t,complete:true,segs:n,
                degenerate:'the box around this floor title is too small to be a plan'});
      continue;
    }
    out.push({floor:t.floor,title:t.s.slice(0,40),t:t,complete:true,segs:n,frame:true,frameM2,
              region:{x0:bx0-2,x1:bx1+2,y0:Math.max(by0-2,y0),y1:by1+2}});
  }
  /* one panel per floor, first title wins */
  const seen=new Set();
  return out.filter(p=>{ if(seen.has(p.floor)) return false; seen.add(p.floor); return true; });
}

export function findPanelsByTitle(doc,opts={}){
  const segs=doc.segs||[];
  if(!segs.length) return [];
  const named=(doc.texts||[])
    .filter(t=>t&&isFinite(t.x)&&isFinite(t.y))
    .map(t=>({x:+t.x,y:+t.y,s:cleanTitle(t)}))
    .filter(t=>((/FLOOR\s+PLAN/i.test(t.s)&&!/AREA/i.test(t.s))||(TITLE_AR.test(t.s)&&floorOf(t.s)))&&
            !/FENCE|SITE|LOCATION|KEY|موقع|مفتاح/i.test(t.s))
    .map(t=>({x:t.x,y:t.y,s:t.s,floor:floorOf(t.s)}))
    .filter(t=>t.floor);
  if(named.length<2) return [];

  const hist=new Map();
  for(const s of segs){ const k=Math.round(((s[1]+s[3])/2)/10)*10; hist.set(k,(hist.get(k)||0)+1); }
  let bandY=0,peak=-1;
  for(const [k,v] of hist) if(v>peak){ peak=v; bandY=k; }
  const th=Math.max(30,peak*0.25);
  let y0=bandY,y1=bandY;
  for(let k=bandY+10;k<=bandY+1200;k+=10){ const v=hist.get(k)||0; if(v>=th) y1=k; else if(k-y1>40) break; }
  for(let k=bandY-10;k>=bandY-1200;k-=10){ const v=hist.get(k)||0; if(v>=th) y0=k; else if(y0-k>40) break; }
  y0-=6; y1+=6;

  const bandLo=y0, bandHi=y1;
  const row=segs.filter(s=>{ const my=(s[1]+s[3])/2; return my>=y0&&my<=y1; });
  if(!row.length) return [];
  let xmin=Infinity,xmax=-Infinity;
  for(const s of row){ const a=Math.min(s[0],s[2]), b=Math.max(s[0],s[2]); if(a<xmin)xmin=a; if(b>xmax)xmax=b; }
  const W=Math.ceil(xmax-xmin)+2;
  const occ=new Uint8Array(W+1);
  for(const s of row){
    const a=Math.max(0,Math.round(Math.min(s[0],s[2])-xmin)), b=Math.min(W,Math.round(Math.max(s[0],s[2])-xmin));
    for(let i=a;i<=b;i++) occ[i]=1;
  }
  const GAP=Math.max(6,opts.gapMm||10);
  const at=i=>i>=0&&i<=W&&occ[i]===1;
  const out=[];
  for(const t of named.slice().sort((a,b)=>a.x-b.x)){
    const seed=Math.round(t.x-xmin);
    if(seed<0||seed>W) continue;
    let l=seed,run=0;
    for(let i=seed;i>=0;i--){ if(at(i)){ run=0; l=i; } else { run++; if(run>=GAP) break; } }
    let r=seed; run=0;
    for(let i=seed;i<=W;i++){ if(at(i)){ run=0; r=i; } else { run++; if(run>=GAP) break; } }
    if(r<=l) continue;
    out.push({floor:t.floor,title:t.s.slice(0,40),complete:true,segs:0,
              region:{x0:xmin+l-3,x1:xmin+r+3,y0,y1}});
  }
  out.sort((a,b)=>a.region.x0-b.region.x0);
  for(let i=1;i<out.length;i++){
    const L=out[i-1].region,R=out[i].region;
    if(R.x0<L.x1){ const mid=(R.x0+L.x1)/2; L.x1=mid; R.x0=mid; }
  }
  // vertical extent per panel: the plan's own plot border. The border's side walls are the long vertical
  // lines of the panel, so their top and bottom are the plan's extent. A sheet or plot frame line that
  // crosses the panel edge to edge is horizontal and short-lived vertically, so it cannot stretch this.
  for(const p of out){
    let ylo=Infinity,yhi=-Infinity,n=0,xlo=Infinity,xhi=-Infinity;
    for(const s of segs){
      if(Math.abs(s[2]-s[0])>0.6) continue;
      const mx=(s[0]+s[2])/2;
      if(mx<p.region.x0||mx>p.region.x1) continue;
      const a=s[1], b=s[3];
      if(Math.abs(b-a)<40) continue;
      if(Math.min(a,b)<ylo) ylo=Math.min(a,b);
      if(Math.max(a,b)>yhi) yhi=Math.max(a,b);
      if(mx<xlo) xlo=mx;
      if(mx>xhi) xhi=mx;
      n++;
    }
    // land just inside the plot border: a region that starts even 1 mm outside it makes the border an
    // interior line and the fill runs round the whole plot instead of the building
    // land exactly on the plot border, the same place the hand box sat: a region even 0.2 mm inside it
    // hides the border from the fill, and the outline then stops at the next line in
    if(n>=2&&yhi>ylo){ p.region.y0=ylo; p.region.y1=yhi; }

    p.segs=n;
  }
  // plans that sit in one row share the row's vertical extent: use the median, so a stray dimension tick
  // or label stroke inside one panel cannot stretch that panel past the others
  if(out.length>=3){
    const med=a=>{ const v=a.slice().sort((x,y)=>x-y); return v[Math.floor(v.length/2)]; };
    const my0=med(out.map(p=>p.region.y0)), my1=med(out.map(p=>p.region.y1));
    for(const p of out){ p.region.y0=my0; p.region.y1=my1; }
  }
  // Sideways the region has one job: keep the neighbouring plans out of this one. So tile the row - split
  // between two panels at the middle of the empty gap between their drawing, and give the outer panels the
  // same margin - instead of trimming each panel to a border that may cut its own floor.
  if(out.length>=2){
    const gaps=[];
    for(let i=1;i<out.length;i++){ const g=out[i].region.x0-out[i-1].region.x1; if(g>0) gaps.push(g); }
    const half=gaps.length?gaps.slice().sort((a,b)=>a-b)[Math.floor(gaps.length/2)]/2:10;
    for(let i=0;i<out.length;i++){
      if(i>0){ const b=(out[i-1].region.x1+out[i].region.x0)/2; out[i-1].region.x1=b; out[i].region.x0=b; }
      else out[i].region.x0-=half;
      if(i===out.length-1) out[i].region.x1+=half;
    }
  }
  // A region edge that lands exactly on a drawn line changes the fill: the edge cuts the line and the
  // outline stops somewhere else. So move every edge into empty space, within a few mm, where it cannot
  // touch the drawing at all. Same drawing in, same ring out, wherever the edge starts.
  {
    const TOL=1.2, MAXSHIFT=4;
    const vx=[], hy=[];
    for(const s of segs){
      if(Math.abs(s[2]-s[0])<=0.6) vx.push(s[0]); else if(Math.abs(s[3]-s[1])<=0.6) hy.push(s[1]);
    }
    vx.sort((a,b)=>a-b); hy.sort((a,b)=>a-b);
    const clearOf=(list,v)=>{
      let lo=0,hi=list.length;
      while(lo<hi){ const m=(lo+hi)>>1; if(list[m]<v-TOL) lo=m+1; else hi=m; }
      for(let i=lo;i<list.length&&list[i]<=v+TOL;i++) return false;
      return true;
    };
    const nudge=(list,v,dir)=>{
      if(clearOf(list,v)) return v;
      for(let d=0.2;d<=MAXSHIFT;d+=0.2){
        if(clearOf(list,v+dir*d)) return v+dir*d;
        if(clearOf(list,v-dir*d)) return v-dir*d;
      }
      return v;
    };
    for(const p of out){
      p.region.x0=nudge(vx,p.region.x0,-1);
      p.region.x1=nudge(vx,p.region.x1,1);
      p.region.y0=nudge(hy,p.region.y0,-1);
      p.region.y1=nudge(hy,p.region.y1,1);
    }
  }
  /* a title whose panel has no room for a plan is not a floor: mark it so the
     page can say why instead of outlining an empty strip */
  for(const p of out){
    const w=p.region.x1-p.region.x0, h=p.region.y1-p.region.y0;
    if(w<25||h<25) p.degenerate='the sheet has no frame around this floor title';
  }
  return out;
}

/* Only the drawing's own floor titles decide panels. The old equal-width strip
   fallback guessed, and every wrong result Mina saw came from it; a sheet with
   no recognizable title now yields no panels and the page says so. */
export function findPanels(doc,opts={}){
  let p=[];
  try{ p=findPanelsByTitle(doc,opts)||[]; }catch(e){ p=[]; }
  /* Header-row layout: only for sheets where the titles are not inside their
     plans - every title in one strip near the top and none of the usual panels
     carrying a frame. Municipality sheets keep the first path untouched. */
  try{
    const titles=(doc.texts||[]).filter(t=>t&&isFinite(t.x)&&isFinite(t.y))
      .map(t=>({x:+t.x,y:+t.y,s:cleanTitle(t)}))
      .map(t=>({...t,floor:floorOf(t.s)}))
      .filter(t=>t.floor&&(/FLOOR\s+PLAN|AREA/i.test(t.s)||TITLE_AR.test(t.s))&&
              !/FENCE|SITE|LOCATION|KEY|موقع|مفتاح/i.test(t.s));
    if(titles.length>=2){
      const ys=titles.map(t=>t.y);
      let yMax=-Infinity; for(const g of (doc.segs||[])){ if(g[1]>yMax)yMax=g[1]; if(g[3]>yMax)yMax=g[3]; }
      if(typeof process!=='undefined'&&process.env&&process.env.DBG)
        console.error('findPanels titles',titles.length,'ys',Math.min(...ys).toFixed(1),Math.max(...ys).toFixed(1),'yMax',yMax.toFixed(1),'framed',p.filter(x=>x.frame).length);
      const headerRow=(Math.max(...ys)-Math.min(...ys)<=110)&&(Math.min(...ys)<yMax*0.25);
      const framed=p.filter(x=>x.frame).length;
      if(headerRow&&framed===0){
        const alt=headerRowPanels(doc,titles);
        /* only take the header-row reading when it covers at least as many
           floors as the usual path did: a floor that reads today must not
           disappear */
        /* take the header-row reading floor by floor: where it found a plan,
           use it; where it did not, keep whatever the usual path had, so a
           floor that reads today cannot disappear */
        if(alt.length){
          const byFloorAlt=new Map(alt.filter(x=>!x.degenerate).map(x=>[x.floor,x]));
          const merged=p.map(x=>byFloorAlt.get(x.floor)||x);
          for(const a of alt) if(!merged.some(m=>m.floor===a.floor)) merged.push(a);
          return merged;
        }
      }
    }
  }catch(e){}
  return p;
}
