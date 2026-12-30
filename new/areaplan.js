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
      let covered=0, stair=0, ded=0, hasCovered=false;
      for(const r of body){
        const hd=heads.filter(t=>t.x<r.x+8&&t.x>r.x-95&&t.y>=r.y-1&&t.y<r.y+70)
                      .sort((a,b)=>a.y-b.y)[0];
        const lab=hd?String(hd.text).toUpperCase():'';
        if(/DEDUCTION/.test(lab)) ded+=r.area;
        else if(/STAIR/.test(lab)) stair+=r.area;
        else covered+=r.area;
        r.section=/DEDUCTION/.test(lab)?'DEDUCTION':/STAIR/.test(lab)?'STAIR':'COVERED';
        if(/COVERED/.test(lab)) hasCovered=true;
      }
      /* a printed NET/TOTAL row, if the table has one */
      const netHead=heads.filter(t=>/NET|TOTAL/i.test(String(t.text))&&Math.abs(t.x-g.x)<140)
        .map(t=>({t,v:valRightOf(texts,t.x,t.y,2.2)})).filter(z=>z.v)
        .sort((a,b)=>b.t.y-a.t.y)[0];
      const sum=+(covered+stair-ded).toFixed(2);
      const net=netHead?num(netHead.v.text):null;
      const tol=Math.max(0.15,0.01*Math.abs(net||sum));
      /* only a table the drawing itself calls COVERED AREA is a floor area; a
         stray dimension table must never be mistaken for one. When the printed
         NET disagrees with the rows (a TOTAL that covers one section only),
         trust the rows and say so. */
      const netMatches=net!=null&&Math.abs(sum-net)<=tol;
      const consistent=hasCovered;
      const flTxt=texts.filter(t=>FLOORK.test(String(t.text)))
        .map(t=>({t,d:Math.abs(t.x-g.x)/3+Math.abs(t.y-body[0].y)})).sort((a,b)=>a.d-b.d)[0];
      out.push({x:g.x,floor:floorOf(flTxt?String(flTxt.t.text):''),rows:body,
                covered:+covered.toFixed(2),stair:+stair.toFixed(2),deduction:+ded.toFixed(2),
                sum,net,netMatches,consistent,total:hasCovered?(netMatches?net:sum):null,
                printedNet:net});
    }
  }
  return out.sort((a,b)=>b.x-a.x);
}
