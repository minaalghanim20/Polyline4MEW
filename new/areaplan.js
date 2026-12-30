/* Read the drawing's own AREA PLAN tables. The municipality prints each floor's
   official area as rows of  W X H = area  under a floor title, with a TOTAL row.
   Those printed numbers are the ground truth, so read them rather than guessing
   at geometry; the flood is then a cross-check, not the answer. */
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
export function areaPlanTables(doc){
  const sheets=(doc.sheets&&doc.sheets.length)?doc.sheets:[doc];
  const out=[];
  for(const s of sheets){
    const texts=(s.texts||[]).filter(t=>t&&isFinite(t.x)&&isFinite(t.y));
    const eqs=texts.filter(t=>String(t.text).trim()==='=');
    const rows=[];
    for(const e of eqs){
      const val=texts.filter(t=>NUM.test(String(t.text))&&t.x>e.x-1&&t.x<e.x+20&&Math.abs(t.y-e.y)<2.6)
        .sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];
      if(!val) continue;
      const dm=texts.filter(t=>DIM.test(String(t.text))&&t.x<e.x-1&&t.x>e.x-80&&Math.abs(t.y-e.y)<2.6)
        .sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];
      const lab=texts.filter(t=>t.x<e.x-1&&t.x>e.x-170&&Math.abs(t.y-e.y)<2.6)
        .sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];
      let w=null,h=null;
      if(dm){ const m=DIM.exec(String(dm.text)); w=num(m[1]); h=num(m[2]); }
      else{
        /* other offices print the two dimensions as separate texts with an X
           between them */
        const xs=texts.filter(t=>/^[Xx×*]$/.test(String(t.text).trim())&&t.x<e.x-1&&t.x>e.x-60&&Math.abs(t.y-e.y)<2.6);
        for(const xt of xs){
          const l=texts.filter(t=>NUM.test(String(t.text))&&t.x<xt.x-0.5&&t.x>xt.x-26&&Math.abs(t.y-e.y)<2.6).sort((a,b)=>b.x-a.x)[0];
          const r=texts.filter(t=>NUM.test(String(t.text))&&t.x>xt.x+0.5&&t.x<xt.x+26&&Math.abs(t.y-e.y)<2.6).sort((a,b)=>a.x-b.x)[0];
          if(l&&r){ w=num(l.text); h=num(r.text); break; }
        }
      }
      rows.push({x:e.x,y:e.y,label:lab?String(lab.text).trim():'',w,h,area:num(val.text)});
    }
    /* one table per x cluster */
    const groups=new Map();
    for(const r of rows){ const k=Math.round(r.x/30); const g=groups.get(k)||{x:r.x,rows:[]}; g.rows.push(r); groups.set(k,g); }
    for(const g of groups.values()){
      const seen=new Set();
      const body=g.rows.filter(r=>r.w!=null&&r.h!=null&&Math.abs(r.w*r.h-r.area)<=Math.max(0.05,0.02*r.area))
        .filter(r=>{const k=r.w+'x'+r.h+'='+r.area; if(seen.has(k)) return false; seen.add(k); return true;});
      if(!body.length) continue;
      body.sort((a,b)=>b.y-a.y);
      const totRow=g.rows.filter(r=>(r.w==null||r.h==null)&&/TOTAL|AREA\s*OF|NET/i.test(r.label))
        .sort((a,b)=>b.y-a.y);
      const tot= totRow.length? totRow[0] : (()=>{ const t=g.rows.filter(r=>(r.w==null||r.h==null)).sort((a,b)=>b.y-a.y); return t[0]||null; })();
      const title=texts.filter(t=>/AREA\s*PLAN|COVERED|TOTAL|AREA\s*OF/i.test(String(t.text))&&Math.abs(t.x-g.x)<220)
        .sort((a,b)=>Math.abs(a.y-body[0].y)-Math.abs(b.y-body[0].y))[0];
      const tlab=title?String(title.text).trim():'';
      /* the floor comes from the heading printed beside the table ("GROUND
         FLOOR AREA PLAN"), else from the total row's label */
      const flTxt=texts.filter(t=>FLOORK.test(String(t.text)))
        .map(t=>({t,d:Math.abs(t.x-g.x)/3+Math.abs(t.y-body[0].y)}))
        .sort((a,b)=>a.d-b.d)[0];
      const fl=floorOf(flTxt?String(flTxt.t.text):'')||floorOf((tot&&tot.label)||'')||floorOf(tlab);
      const sum=+body.reduce((a,b)=>a+b.area,0).toFixed(2);
      /* Trust a table only when it is headed COVERED AREA and its rows add up
         to the printed total, either directly or with one row being a
         deduction (printed as a row but subtracted from the total). */
      const tol=Math.max(0.05,0.01*Math.abs(tot?tot.area:0));
      let consistent=false;
      if(tot){
        if(Math.abs(sum-tot.area)<=tol) consistent=true;
        else for(const r of body) if(Math.abs(sum-2*r.area-tot.area)<=tol){ consistent=true; break; }
      }
      const covered=/COVERED/i.test(tlab);
      if(!covered) consistent=false;
      out.push({x:g.x,title:tlab,floor:fl,rows:body,total:tot?tot.area:null,sum,consistent});
    }
  }
  return out.sort((a,b)=>b.x-a.x);
}
