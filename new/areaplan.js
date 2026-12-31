/* Read the drawing's own AREA PLAN tables. The municipality prints each floor's
   official area as sections of  W X H = area  rows - COVERED AREA, sometimes
   STAIR AREA, and DEDUCTION - with a NET or TOTAL row underneath. Those printed
   numbers are the ground truth: read them rather than guessing at geometry, and
   keep the flood as a cross-check. */
const N='\\d{1,3}[.,]\\d{1,2}';
const NUM=new RegExp('^\\s*'+N+'\\s*$');
const DIM=new RegExp('^\\s*('+N+')\\s*[Xx×*]\\s*('+N+')\\s*$');
const FLOORK=/GROUND|FIRST|SECOND|THIRD|ROOF|BASEMENT|PENTHOUSE|MEZZ/i;
const num=s=>+String(s).replace(',','.');
const floorOf=s=>{const u=String(s).toUpperCase();
  if(/BASEMENT|قبو/.test(u)) return 'BASEMENT';
  if(/GROUND|ارضي|أرضي/.test(u)) return 'GROUND';
  if(/FIRST|اول|أول/.test(u)) return 'FIRST';
  if(/SECOND|ثاني/.test(u)) return 'SECOND';
  if(/THIRD|ثالث/.test(u)) return 'THIRD';
  if(/ROOF|سطح/.test(u)) return 'ROOF';
  return null;};
const valRightOf=(texts,x,y,tol=1.6)=>
  texts.filter(t=>NUM.test(String(t.text))&&t.x>x+0.5&&t.x<x+70&&Math.abs(t.y-y)<tol)
       .sort((a,b)=>a.x-b.x)[0];
export function areaPlanTables(doc){
  const sheets=(doc.sheets&&doc.sheets.length)?doc.sheets:[doc];
  const out=[];
  for(const s of sheets){
    const texts=(s.texts||[]).filter(t=>t&&isFinite(t.x)&&isFinite(t.y));
    /* rows come from the W X H texts themselves: some offices omit the "=" */
    const rows=[];
    for(const d of texts){
      const m=DIM.exec(String(d.text)); if(!m) continue;
      const w=num(m[1]), h=num(m[2]);
      const v=valRightOf(texts,d.x,d.y);
      if(!v) continue;
      const area=num(v.text);
      if(Math.abs(w*h-area)>Math.max(0.05,0.02*area)) continue;
      rows.push({x:d.x,y:d.y,w,h,area});
    }
    if(!rows.length) continue;
    const heads=texts.filter(t=>/COVERED|DEDUCTION|STAIR|NET\s*AREA|TOTAL\s*AREA|AREA\s*PLAN/i.test(String(t.text)));
    const groups=new Map();
    for(const r of rows){ const k=Math.round(r.x/40); const g=groups.get(k)||{x:r.x,rows:[]}; g.rows.push(r); groups.set(k,g); }
    for(const g of groups.values()){
      const seen=new Set();
      const body=g.rows.filter(r=>{const k=r.w+'x'+r.h+'='+r.area; if(seen.has(k)) return false; seen.add(k); return true;})
                         .sort((a,b)=>b.y-a.y);
      if(!body.length) continue;
      /* Sections: a floor's table can print several - COVERED AREA, STAIR AREA,
         DEDUCTION - and each carries its own TOTAL. A TOTAL that sits between two
         section headings belongs to the section above it; a TOTAL below every
         section heading is the floor's own net. The external stair is its own
         section and is never added to a covered area. */
      const secHeads=heads.filter(t=>/COVERED|DEDUCTION|STAIR/i.test(String(t.text))&&Math.abs(t.x-g.x)<140)
                           .sort((a,b)=>b.y-a.y);
      const secOf=y=>{ let cur=null; for(const h of secHeads){ if(h.y>=y-0.5) cur=h; else break; } return cur; };
      const secName=h=>{ const l=h?String(h.text).toUpperCase():''; return /DEDUCTION/.test(l)?'DEDUCTION':/STAIR/.test(l)?'STAIR':'COVERED'; };
      const secs={COVERED:{sum:0,total:null,rows:0},STAIR:{sum:0,total:null,rows:0},DEDUCTION:{sum:0,total:null,rows:0}};
      for(const r of body){
        const hd=secOf(r.y); const nm=secName(hd);
        secs[nm].sum+=r.area; secs[nm].rows++; r.section=nm;
      }
      let floorNet=null;
      for(const t of heads.filter(z=>/NET|TOTAL/i.test(String(z.text))&&Math.abs(z.x-g.x)<140)){
        const v=valRightOf(texts,t.x,t.y,2.2); if(!v) continue;
        const below=secHeads.some(h=>h.y<t.y-0.5);
        if(!below) floorNet=num(v.text);
        else { const nm=secName(secOf(t.y+0.5)); if(secs[nm].total==null) secs[nm].total=num(v.text); }
      }
      for(const k of Object.keys(secs)) secs[k].sum=+secs[k].sum.toFixed(2);
      const hasCovered=secs.COVERED.rows>0;
      const coveredVal=secs.COVERED.total!=null?secs.COVERED.total:secs.COVERED.sum;
      const dedVal=secs.DEDUCTION.total!=null?secs.DEDUCTION.total:secs.DEDUCTION.sum;
      const sum=+(coveredVal-dedVal).toFixed(2);
      const net=floorNet;
      const tol=Math.max(0.15,0.01*Math.abs(net||sum));
      const netMatches=net!=null&&Math.abs(sum-net)<=tol;
      const consistent=hasCovered;
      const total=!hasCovered?null:(netMatches?net:sum);
      const flTxt=texts.filter(t=>FLOORK.test(String(t.text)))
        .map(t=>({t,d:Math.abs(t.x-g.x)/3+Math.abs(t.y-body[0].y)})).sort((a,b)=>a.d-b.d)[0];
      out.push({x:g.x,floor:floorOf(flTxt?String(flTxt.t.text):''),rows:body,
                covered:secs.COVERED.sum,stair:secs.STAIR.sum,deduction:secs.DEDUCTION.sum,
                coveredTotal:secs.COVERED.total,stairTotal:secs.STAIR.total,dedTotal:secs.DEDUCTION.total,
                sum,net,netMatches,consistent,total,printedNet:net});
    }
  }
  return out.sort((a,b)=>b.x-a.x);
}

/* ---- drawings whose titles and tables are in the old Arabic font code ----
   Kuwaiti offices that still plot with the legacy Arabic SHX font send the
   floor title as "lshpm Hg],v HBVqD" (مخطط المساحة للدور الأرضي) and split a
   table row into separate texts on one line: 1.00 X 14.05 X 13.00 = 182.65.
   The floor word at the end of a title is stable across those fonts, so the
   floor is read from it and never guessed. A total is used only when the rows
   above it reproduce it by one of the two ways such a table adds up - a plain
   signed sum, or the covered row less the rows under it - so a table that does
   not add up yields no number at all. */
const LEG_FLOOR={BVQD:'GROUND',BQVD:'GROUND',BVQN:'GROUND','B,G':'FIRST','H,G':'FIRST',
  GEHKD:'SECOND',GEHKN:'SECOND',GEHGE:'THIRD','S\'P':'ROOF','SV]HF':'BASEMENT','S],HF':'BASEMENT'};
export function legacyFloorOf(raw){
  const toks=String(raw==null?'':raw).toUpperCase().replace(/\s+/g,' ').trim().split(' ');
  const last=toks[toks.length-1]||'';
  const cand=[last];
  if(/^HG/.test(last)) cand.push(last.slice(2));
  if(/^H/.test(last)) cand.push(last.slice(1));
  if(/^G/.test(last)) cand.push(last.slice(1));
  for(const c of cand) if(LEG_FLOOR[c]) return LEG_FLOOR[c];
  return null;
}
const NUM3=/^-?\d{1,3}(?:[.,]\d{1,3})?$/;
export function legacyAreaTables(doc){
  const sheets=(doc.sheets&&doc.sheets.length)?doc.sheets:[doc];
  const out=[];
  for(const s of sheets){
    const texts=(s.texts||[]).filter(t=>t&&isFinite(t.x)&&isFinite(t.y));
    /* rows: the numbers that share a line, cut into runs where the gap between
       one drawing's table and the next one's is; two tables often sit at the
       same height, and their rows must not be read as one row */
    const lines=new Map();
    for(const t of texts){
      if(!NUM3.test(String(t.text).trim())) continue;
      const k=Math.round(t.y*2)/2;
      if(!lines.has(k)) lines.set(k,[]);
      lines.get(k).push(t);
    }
    const rows=[];
    for(const [y,line] of lines){
      if(line.length<3) continue;
      line.sort((a,b)=>a.x-b.x);
      const runs=[[line[0]]];
      for(let i=1;i<line.length;i++){
        if(line[i].x-runs[runs.length-1][runs[runs.length-1].length-1].x>60) runs.push([]);
        runs[runs.length-1].push(line[i]);
      }
      for(const run of runs){
        if(run.length<3) continue;
        const v=run.map(t=>num(t.text));
        for(let s0=0;s0<v.length;s0++){
          let hit=false;
          for(const nf of [3,2]){
            if(s0+nf>=v.length) continue;
            const f=v.slice(s0,s0+nf), r=v[s0+nf];
            if(!(Math.abs(r)>0.5)) continue;
            let p=1; for(const q of f) p*=q;
            if(Math.abs(p-r)>Math.max(0.06,0.02*Math.abs(r))) continue;
            rows.push({x:run[s0].x,y,area:r,f}); hit=true; break;
          }
          if(hit) break;
        }
      }
    }
    if(!rows.length) continue;
    const groups=new Map();
    for(const r of rows){ const k=Math.round(r.x/40); if(!groups.has(k)) groups.set(k,[]); groups.get(k).push(r); }
    for(const g of groups.values()){
      g.sort((a,b)=>b.y-a.y);
      const usedY=new Set(g.map(r=>Math.round(r.y*2)/2));
      const cands=texts.filter(t=>NUM3.test(String(t.text).trim())&&Math.abs(t.x-g[0].x)<90&&!usedY.has(Math.round(t.y*2)/2))
        .map(t=>({v:num(t.text),y:t.y})).filter(c=>c.v>15).sort((a,b)=>b.y-a.y);
      let total=null,how=null,block=null;
      for(const c of cands){
        const above=g.filter(r=>r.y>c.y+0.4);
        if(above.length<2) continue;
        const S=+above.reduce((a,b)=>a+b.area,0).toFixed(3);
        const L=Math.max(...above.map(r=>r.area));
        const tol=Math.max(0.15,0.01*Math.abs(c.v));
        if(Math.abs(S-c.v)<=tol){ total=c.v; how='sum'; block=above; break; }
        if(Math.abs((L-(S-L))-c.v)<=tol){ total=c.v; how='largest-less-deductions'; block=above; break; }
      }
      if(total==null) continue;
      const flTxt=texts.filter(t=>FLOORK.test(String(t.text))||legacyFloorOf(String(t.text)))
        .map(t=>({t,d:Math.abs(t.x-g[0].x)/3+Math.abs(t.y-g[0].y)})).sort((a,b)=>a.d-b.d)[0];
      const floor=flTxt?(floorOf(String(flTxt.t.text))||legacyFloorOf(String(flTxt.t.text))):null;
      if(!floor) continue;
      out.push({x:g[0].x,floor,total,how,rows:block,legacy:true,consistent:true,netMatches:true,
                covered:+block.reduce((a,b)=>a+b.area,0).toFixed(2),stairTotal:0});
    }
  }
  return out.sort((a,b)=>b.x-a.x);
}
