/* Two rules shared by the page and the audit harness.
   1) pickScale - the drawing's own dimension labels decide the scale, but only
      when enough of them agree; otherwise the sheet's printed scale, then the
      default. The scale actually used is returned so the page can show it.
   2) checkRing - refuse an outline that cannot be a floor plan: a sliver, a
      shape spanning the sheet, or an area outside a floor-plate band. */
import {calibrate} from './calibrate.js';

export const DEFAULT_DENOM=131.8;

export function printedScale(sheet){
  const counts=new Map();
  for(const t of (sheet.texts||[])){
    const s=String(t.text==null?'':t.text);
    const m=s.match(/(?:^|[^0-9])1\s*[:/]\s*(\d{2,4})(?![0-9])/);
    if(!m) continue;
    const v=parseFloat(m[1]);
    if(v>=20&&v<=2000) counts.set(v,(counts.get(v)||0)+1);
  }
  let best=null,bestN=0;
  for(const [v,c] of counts) if(c>bestN){best=v;bestN=c;}
  return best;
}

export function pickScale(sheet, opts={}){
  const MIN_LABELS=opts.minLabels||30, MIN_SHARE=opts.minShare||0.08;
  const printed=printedScale(sheet);
  let cal=null;
  try{ cal=calibrate(sheet); }catch(e){ cal=null; }
  const ok=!!(cal&&cal.denom&&cal.usedTexts>=MIN_LABELS&&cal.share>=MIN_SHARE);
  if(ok){
    /* when the labels confirm the default, keep the default so results do not
       wobble in the last decimal */
    if(Math.abs(cal.denom-DEFAULT_DENOM)/DEFAULT_DENOM<=0.01)
      return {denom:DEFAULT_DENOM, source:'labels (agrees with default)', printed, cal};
    return {denom:cal.denom, source:'labels', printed, cal};
  }
  if(printed) return {denom:printed, source:'printed', printed, cal};
  return {denom:DEFAULT_DENOM, source:'default', printed, cal};
}

/* An outline that is a sliver, spans the sheet, or has an area no floor plate
   has is not a floor plan: say so and leave that floor blank. */
export function checkRing(ring, areaM2, sheet, panel, opts={}){
  opts=opts||{};
  const MIN_A=opts.minArea||8, MAX_A=opts.maxArea||2500;
  if(!ring||ring.length<3) return 'no outline could be traced';
  if(!(areaM2>0)) return 'no area could be measured';
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  for(const p of ring){ if(p.x<x0)x0=p.x; if(p.x>x1)x1=p.x; if(p.y<y0)y0=p.y; if(p.y>y1)y1=p.y; }
  const w=x1-x0, h=y1-y0, bbox=w*h;
  const sheetW=(sheet&&sheet.paper&&sheet.paper.w)||0;
  if(areaM2<MIN_A) return 'the outline is only '+areaM2.toFixed(1)+' m², too small to be a floor';
  if(areaM2>MAX_A) return 'the outline covers '+areaM2.toFixed(0)+' m², too large to be one floor';
  if(sheetW&&w>sheetW*0.5) return 'the outline runs across the whole sheet';
  /* a strip that runs from edge to edge of its own panel is a drawing line
     picked up as a closed shape, not a floor */
  if(panel&&panel.region){
    const pw=panel.region.x1-panel.region.x0, ph=panel.region.y1-panel.region.y0;
    if(pw>0&&ph>0){
      if(w>=0.85*pw&&h<=0.45*ph) return 'the outline runs across the sheet as a strip, not a floor';
      if(h>=0.85*ph&&w<=0.45*pw) return 'the outline runs down the sheet as a strip, not a floor';
    }
  }
  if(bbox>0&&(w/h>14||h/w>14)) return 'the outline is a sliver, not a floor plan';
  if(bbox>0&&areaM2>0){
    /* fill ratio: a real floor fills a good part of its own box */
    const paperArea=bbox;                       /* ring units are paper mm */
    const fill=Math.abs(polyArea(ring))/paperArea;
    if(fill<0.10) return 'the outline is a sliver, not a floor plan';
  }
  return null;
}

function polyArea(pts){
  let a=0;
  for(let i=0;i<pts.length;i++){ const p=pts[i], q=pts[(i+1)%pts.length]; a+=p.x*q.y-q.x*p.y; }
  return a/2;
}
