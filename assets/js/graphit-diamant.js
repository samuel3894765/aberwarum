(() => {
"use strict";
const $=id=>document.getElementById("gd-"+id);
if (!$("graphite")) return;
let dark=document.documentElement.dataset.theme === "dark";
function graphiteLattice(){
  const pts=[],edges=[],map=new Map();
  // Layer of regular hexagons, two-dimensional honeycomb. AB offset alternates.
  for(let level=0;level<3;level++){
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
      if(Math.abs(i+j)>1)continue;
      const cx=Math.sqrt(3)*(i+j/2),cy=1.5*j+(level%2?1:0);
      const ring=[];
      for(let k=0;k<6;k++){const angle=(30+60*k)*Math.PI/180;const x=cx+Math.cos(angle),y=cy+Math.sin(angle),z=(level-1)*2.1;const key=[x,y,z].map(v=>Math.round(v*1000)).join(",");
        if(!map.has(key)){map.set(key,pts.length);pts.push([x,y,z]);}ring.push(map.get(key));}
      for(let k=0;k<6;k++){let a=ring[k],b=ring[(k+1)%6];if(a>b)[a,b]=[b,a];edges.push([a,b]);}
    }
  }
  return {pts,edges:Array.from(new Map(edges.map(e=>[e.join(","),e])).values())};
}
function diamondLattice(){
  const pts=[],seen=new Set(),edges=[];
  const basis=[[0,0,0],[0,.5,.5],[.5,0,.5],[.5,.5,0],[.25,.25,.25],[.25,.75,.75],[.75,.25,.75],[.75,.75,.25]];
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)for(const b of basis){const v=[b[0]+i-.25,b[1]+j-.25,b[2]+k-.25];if(Math.hypot(...v)>.83)continue;let key=v.join(",");if(!seen.has(key)){seen.add(key);pts.push(v.map(x=>x*6.3));}}
  for(let a=0;a<pts.length;a++)for(let b=a+1;b<pts.length;b++){let d=Math.hypot(...pts[a].map((v,k)=>v-pts[b][k]));if(Math.abs(d-6.3*Math.sqrt(3)/4)<.02)edges.push([a,b]);}
  return {pts,edges};
}
const models=[{el:$("graphite"),...graphiteLattice(),rx:-1.18,ry:.22,rz:.12,type:"graphite"},{el:$("diamond"),...diamondLattice(),rx:-.43,ry:.62,rz:.12,type:"diamond"}];
for(const m of models){m.start=[m.rx,m.ry,m.rz];m.zoom=1;center(m.pts);}
function center(pts){const center=[0,1,2].map(i=>pts.reduce((n,p)=>n+p[i],0)/pts.length);for(const p of pts)for(let i=0;i<3;i++)p[i]-=center[i]}
function rotate([x,y,z],m){
  let c=Math.cos(m.rx),s=Math.sin(m.rx);[y,z]=[y*c-z*s,y*s+z*c];
  c=Math.cos(m.ry);s=Math.sin(m.ry);[x,z]=[x*c+z*s,-x*s+z*c];
  c=Math.cos(m.rz);s=Math.sin(m.rz);[x,y]=[x*c-y*s,x*s+y*c];return [x,y,z];
}
function drawModel(m){
  let canvas=m.el,b=canvas.getBoundingClientRect();if(!b.width||!b.height)return;
  let dpr=Math.min(2,window.devicePixelRatio||1),w=b.width,h=b.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);let ctx=canvas.getContext("2d");ctx.scale(dpr,dpr);
  const color=m.type==="graphite"?(dark?["#d9e0e1","#7c8e96","#485864"]:["#dfe6e8","#829097","#4c585f"]):(dark?["#d9f6df","#83b69a","#387955"]:["#e0f2e4","#69a483","#2f7755"]);
  const vs=m.pts.map(p=>rotate(p,m));const maxDimension=Math.max(...vs.map(p=>Math.hypot(p[0],p[1]))),scale=Math.min(w,h)*.39/maxDimension;
  const projection=vs.map(([x,y,z])=>{const f=1+z*.035;return {x:w/2+x*scale*f,y:h/2-y*scale*f,z,r:(m.type==="graphite"?4.3:5.2)*f};});
  const order=[...m.edges.map(([a,b])=>({type:"bond",a,b,z:(projection[a].z+projection[b].z)/2})),...projection.map((v,a)=>({type:"atom",a,z:v.z}))].sort((a,b)=>a.z-b.z);
  for(const item of order){
    const a=projection[item.a];
    if(item.type==="bond"){const b=projection[item.b];ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineCap="round";ctx.strokeStyle=color[2];ctx.globalAlpha=.75;ctx.lineWidth=m.type==="graphite"?2.1:3;ctx.stroke();}
    else {ctx.globalAlpha=1;const rad=a.r;const g=ctx.createRadialGradient(a.x-rad*.3,a.y-rad*.38,0,a.x,a.y,rad);g.addColorStop(0,color[0]);g.addColorStop(.55,color[1]);g.addColorStop(1,color[2]);ctx.beginPath();ctx.arc(a.x,a.y,rad,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=dark?"#effff430":"#14251b28";ctx.lineWidth=.5;ctx.stroke();}
  }
  ctx.globalAlpha=1;
}
for(const m of models){
 let pointer=null,px,py;
 m.el.addEventListener("pointerdown",e=>{pointer=e.pointerId;px=e.clientX;py=e.clientY;m.el.setPointerCapture(pointer);m.el.classList.add("gd-dragging");});
 m.el.addEventListener("pointermove",e=>{if(pointer!==e.pointerId)return;m.ry+=(e.clientX-px)*.012;m.rx+=(e.clientY-py)*.012;px=e.clientX;py=e.clientY;drawModel(m)});
 const done=e=>{if(pointer===e.pointerId){pointer=null;m.el.classList.remove("gd-dragging");}};
 m.el.addEventListener("pointerup",done);m.el.addEventListener("pointercancel",done);m.el.addEventListener("lostpointercapture",done);
 m.el.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();if(e.key==="ArrowLeft")m.ry-=.14;if(e.key==="ArrowRight")m.ry+=.14;if(e.key==="ArrowUp")m.rx-=.14;if(e.key==="ArrowDown")m.rx+=.14;drawModel(m)});
 document.querySelector('[data-gd-reset="'+m.type+'"]').addEventListener("click",()=>{[m.rx,m.ry,m.rz]=m.start;drawModel(m);});
 new ResizeObserver(()=>drawModel(m)).observe(m.el);
}
const pressure=$("pressure"),temp=$("temp"),phase=$("phase-chart"),phaseG=$("phase-content");
const boundaryPoints=[[300,1.7],[500,2.02],[700,2.61],[900,3.23],[1100,3.91],[1300,4.51],[1373.15,4.69],[1898.15,6.0025],[2000,6.257125]];
function boundary(T){for(let i=1;i<boundaryPoints.length;i++){let [x,y]=boundaryPoints[i], [x0,y0]=boundaryPoints[i-1];if(T<=x)return y0+(T-x0)/(x-x0)*(y-y0);}return boundaryPoints.at(-1)[1];}
function ptChart(){
 const compact=phase.getBoundingClientRect().width<470,W=compact?390:660,H=compact?330:420;
 const L=compact?53:73,R=W-19,T=20,B=H-66;
 phase.setAttribute("viewBox","0 0 "+W+" "+H);
 const clip=phase.querySelector("clipPath rect");for(const [k,v] of Object.entries({x:L,y:T,width:R-L,height:B-T}))clip.setAttribute(k,v);
 const X=t=>L+(t-300)/1700*(R-L),Y=p=>B-p/8*(B-T), point=([t,p])=>X(t).toFixed(2)+","+Y(p).toFixed(2);
 const line=boundaryPoints.map(point).join(" ");
 const lower=[[300,0],[2000,0],...boundaryPoints.slice().reverse()].map(point).join(" ");
 const upper=[[300,8],[2000,8],...boundaryPoints.slice().reverse()].map(point).join(" ");
 const P=Number(pressure.value),Te=Number(temp.value),px=X(Te),py=Y(P),border=boundary(Te);
 let s='<g clip-path="url(#gd-plot-clip)"><polygon points="'+lower+'" fill="var(--graphite-bg)"/><polygon points="'+upper+'" fill="var(--diamond-bg)"/>';
 for(let p=0;p<=8;p+=2)s+='<line x1="'+L+'" x2="'+R+'" y1="'+Y(p)+'" y2="'+Y(p)+'" stroke="var(--muted)" opacity=".15"/>';
 const ticks=compact?[300,800,1300,1800]:[300,600,900,1200,1500,1800,2000];
 for(const t of ticks)s+='<line x1="'+X(t)+'" x2="'+X(t)+'" y1="'+T+'" y2="'+B+'" stroke="var(--muted)" opacity=".12"/>';
 s+='<polyline points="'+line+'" fill="none" stroke="var(--green)" stroke-width="2" stroke-dasharray="5 4"/><line x1="'+X(1373.15)+'" y1="'+Y(4.69)+'" x2="'+X(1898.15)+'" y2="'+Y(6.0025)+'" stroke="var(--green)" stroke-width="2.6"/>';
 s+='<text x="'+X(660)+'" y="'+Y(6.25)+'" font-size="'+(compact?18:23)+'" font-weight="bold" fill="var(--diamond)">Diamant</text><text x="'+X(1350)+'" y="'+Y(1.45)+'" font-size="'+(compact?18:23)+'" font-weight="bold" fill="var(--graphite)">Graphit</text>';
 s+='<line x1="'+px+'" x2="'+px+'" y1="'+py+'" y2="'+B+'" stroke="var(--ink)" opacity=".65" stroke-dasharray="4 4"/><line x1="'+L+'" x2="'+px+'" y1="'+py+'" y2="'+py+'" stroke="var(--ink)" opacity=".65" stroke-dasharray="4 4"/></g>';
 s+='<path d="M'+L+' '+T+' V'+B+' H'+R+'" stroke="var(--ink)" stroke-width="1.5" fill="none"/>';
 for(let p=0;p<=8;p+=2)s+='<text x="'+(L-9)+'" y="'+(Y(p)+4)+'" font-size="13" fill="var(--muted)" text-anchor="end">'+p+'</text>';
 for(const t of ticks)s+='<text x="'+X(t)+'" y="'+(B+20)+'" font-size="12" fill="var(--muted)" text-anchor="middle">'+t+'</text>';
 s+='<text x="'+((L+R)/2)+'" y="'+(H-13)+'" font-size="14" text-anchor="middle" fill="var(--ink)">Temperatur (K)</text><text x="16" y="'+((T+B)/2)+'" transform="rotate(-90 16 '+((T+B)/2)+')" text-anchor="middle" font-size="14" fill="var(--ink)">Druck (GPa)</text>';
 s+='<circle cx="'+px+'" cy="'+py+'" r="7" stroke="var(--paper)" stroke-width="2.5" fill="var(--ink)"/>';
 phaseG.innerHTML=s;
 $("temp-val").textContent=Te.toLocaleString("de-CH")+" K";$("pressure-val").textContent=P.toFixed(1).replace(".",",")+" GPa";
 const eq=Math.abs(P-border)<.065;const diamond=P>border;
 $("phase-result").innerHTML='<span class="gd-phase-indicator" style="background:var(--'+(eq?"green":diamond?"diamond":"graphite")+')"></span>'+(eq?'<strong>Nahe der Phasengrenze.</strong> Beide Phasen haben annähernd dieselbe freie Enthalpie.':('<strong>'+(diamond?"Diamant":"Graphit")+'</strong> ist unter diesen Bedingungen thermodynamisch stabil.'));
}
pressure.addEventListener("input",ptChart);temp.addEventListener("input",ptChart);
$("surface").addEventListener("click",()=>{temp.value=300;pressure.value=0;ptChart()});
$("mantle").addEventListener("click",()=>{temp.value=1500;pressure.value=5.5;ptChart()});
phase.addEventListener("pointerdown",e=>{const p=phase.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const v=p.matrixTransform(phase.getScreenCTM().inverse());const compact=phase.viewBox.baseVal.width<500,W=phase.viewBox.baseVal.width,H=phase.viewBox.baseVal.height,L=compact?53:73,R=W-19,T=20,B=H-66;if(v.x>=L&&v.x<=R&&v.y>=T&&v.y<=B){temp.value=Math.round((300+(v.x-L)/(R-L)*1700)/10)*10;pressure.value=Math.round((B-v.y)/(B-T)*80)/10;ptChart();}});
new ResizeObserver(ptChart).observe(phase);
function energyDiagram(id,activation){
 const root=$(id),mobile=root.getBoundingClientRect().width<470,W=mobile?390:660,H=mobile?300:335;const L=mobile?50:65,R=W-20,T=22,B=H-43;const w=R-L;
 const x1=L+w*.23,xp=L+w*.51,x2=L+w*.79,y1=H*.51,yp=H*.19,y2=H*.72,fs=mobile?13:15,sm=mobile?11:13;
 const curve='M'+(L+5)+' '+(T+23)+' C'+(L+w*.08)+' '+(T+34)+' '+(x1-w*.10)+' '+y1+' '+x1+' '+y1+' C'+(x1+w*.14)+' '+y1+' '+(xp-w*.09)+' '+yp+' '+xp+' '+yp+' C'+(xp+w*.11)+' '+yp+' '+(x2-w*.11)+' '+y2+' '+x2+' '+y2+' C'+(x2+w*.10)+' '+y2+' '+(R-w*.05)+' '+(H*.48)+' '+(R-5)+' '+(H*.42);
 let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(activation?'Freie Enthalpie gegen Reaktionskoordinate: Aktivierungsbarriere vom Minimum des Diamanten zum Energiemaximum.':'Energielandschaft: Diamant ist ein lokales, Graphit ein globales Minimum.')+'"><defs><marker id="arrow-'+id+'" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#b27636"/></marker></defs>';
 s+='<path d="M'+L+' '+T+' V'+B+' H'+R+'" stroke="var(--ink)" stroke-width="1.4" fill="none"/><text transform="translate(16 '+((B+T)/2)+') rotate(-90)" font-size="'+fs+'" fill="var(--ink)" text-anchor="middle">Freie Enthalpie G</text><text x="'+((L+R)/2)+'" y="'+(H-11)+'" fill="var(--ink)" font-size="'+fs+'" text-anchor="middle">Reaktionskoordinate</text>';
 s+='<path d="'+curve+'" stroke="var(--green)" stroke-width="3" fill="none" stroke-linecap="round"/>';
 if(activation){const bx=xp-9;s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+y1+'" stroke="#b27636" stroke-dasharray="4 4"/><line x1="'+bx+'" x2="'+xp+'" y1="'+yp+'" y2="'+yp+'" stroke="#b27636" stroke-dasharray="4 4"/><line x1="'+bx+'" x2="'+bx+'" y1="'+(yp+2)+'" y2="'+(y1-2)+'" stroke="#b27636" stroke-width="2" marker-start="url(#arrow-'+id+')" marker-end="url(#arrow-'+id+')"/><text x="'+xp+'" y="'+(yp-13)+'" font-size="'+fs+'" fill="#b27636" text-anchor="middle" font-weight="bold">Aktivierungsbarriere</text>';}
 else{s+='<text x="'+xp+'" y="'+(yp-12)+'" font-size="'+sm+'" fill="var(--muted)" text-anchor="middle">Energiemaximum</text>';}
 s+='<circle cx="'+x1+'" cy="'+y1+'" r="4.6" fill="var(--diamond)"/><circle cx="'+x2+'" cy="'+y2+'" r="4.6" fill="var(--graphite)"/>';
 s+='<text x="'+x1+'" y="'+(y1+23)+'" font-size="'+fs+'" fill="var(--diamond)" font-weight="bold" text-anchor="middle">Diamant</text><text x="'+x1+'" y="'+(y1+39)+'" font-size="'+sm+'" fill="var(--muted)" text-anchor="middle">Lokales Minimum</text><text x="'+x2+'" y="'+(y2-15)+'" font-size="'+fs+'" fill="var(--graphite)" font-weight="bold" text-anchor="middle">Graphit</text><text x="'+x2+'" y="'+(y2+20)+'" font-size="'+sm+'" fill="var(--muted)" text-anchor="middle">Globales Minimum</text></svg>';
 root.innerHTML=s;
}
for(const [id,a] of [["energy1",false],["energy2",true]]){new ResizeObserver(()=>energyDiagram(id,a)).observe($(id));energyDiagram(id,a);}

new MutationObserver(() => {
  dark=document.documentElement.dataset.theme === "dark";
  models.forEach(drawModel);
}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
models.forEach(drawModel);
ptChart();
})();
