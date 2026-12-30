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
