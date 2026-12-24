(() => {
const colors={ocean:'#477f88',land:'#a6bd8c',moon:'#a6aeae'};
function circle(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
function line(c,x,y,x2,y2,color,w=1,dash=[]){c.beginPath();c.setLineDash(dash);c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=w;c.stroke();c.setLineDash([])}
function text(c,t,x,y,color,size=13,align='center',weight='400'){c.fillStyle=color;c.font=weight+' '+size+'px Arial, sans-serif';c.textAlign=align;c.fillText(t,x,y)}
function planet(c,x,y,r,earth=true){c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.clip();let g=c.createRadialGradient(-r*.35,-r*.38,r*.08,0,0,r*1.1);g.addColorStop(0,earth?'#82b2ad':'#e0dfd5');g.addColorStop(.75,earth?'#427b85':'#a4aaa6');g.addColorStop(1,earth?'#2e515d':'#686e6b');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);if(earth){const lands=[[-.86,-.26,-.62,-.72,-.29,-.63,-.19,-.44,-.36,-.2,-.28,.02,-.52,.04,-.63,-.16],[-.28,.08,-.02,.22,-.13,.58,-.37,.89,-.48,.45], [.15,-.69,.57,-.76,.92,-.42,.66,-.17,.41,-.25,.25,-.02,.07,-.16,-.05,-.43],[.16,.1,.48,.13,.5,.38,.31,.64,.08,.37],[.6,.47,.86,.35,.93,.58,.69,.71]];c.fillStyle='#9bbd90';for(const p of lands){c.beginPath();c.moveTo(p[0]*r,p[1]*r);for(let i=2;i<p.length;i+=2)c.lineTo(p[i]*r,p[i+1]*r);c.closePath();c.fill()}c.globalAlpha=.16;c.strokeStyle='#eaf7ec';c.lineWidth=r*.06;c.beginPath();c.ellipse(-r*.08,-r*.24,r*.9,r*.12,.18,0,Math.PI*2);c.stroke();c.globalAlpha=1;}else{for(const [a,b,s] of [[-.3,-.26,.17],[.42,.13,.24],[-.32,.5,.16],[.2,-.51,.1],[.67,-.4,.12]]){circle(c,a*r,b*r,s*r,'#8e9692');c.beginPath();c.arc(a*r,b*r,s*r*.78,0,Math.PI*2);c.strokeStyle='#c3c7bf';c.lineWidth=1;c.stroke()}}c.restore();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle=earth?'#a1b8a0':'#c9ccc4';c.lineWidth=1;c.stroke()}
function marker(c,x,y){circle(c,x,y,4.5,'#163c30');circle(c,x,y,1.3,'#f3f5ee')}
function bary(c,n) {
  const dark = document.documentElement.dataset.theme === 'dark';

  const labelColor = dark ? '#d4e5d9' : '#365b4a';
  const baryColor = dark ? '#eab487' : '#8f502b';

  let x=85,y=61,m=340,r=n===1?35:42,mr=n===1?35:15;

  line(c,x,y,m,y,'#91a998',1,[4,5]);
  planet(c,x,y,r,true);

  if(n===0){
    c.beginPath();
    c.arc(m,y,mr,0,Math.PI*2);
    c.setLineDash([3,3]);
    c.strokeStyle='#a4b2a7';
    c.stroke();
    c.setLineDash([]);
  }else{
    planet(c,m,y,mr,false);
  }

  marker(c,x,y);
  marker(c,m,y);

  let bx=n===0?x:n===1?(x+m)/2:x+r*.73;

  circle(c,bx,y,8,'#f6d3b8');
  circle(c,bx,y,4.8,'#c76b37');
  line(c,bx,y-9,bx,17,'#bf753e');

  text(c,'Baryzentrum',bx,12,baryColor,13,'center','700');
  text(c,'Erde',x,117,labelColor,13);
  text(c,'Mond',m,117,labelColor,13);
}
function arrow(c,x,y,x2,y2,color,w=2){line(c,x,y,x2,y2,color,w);let a=Math.atan2(y2-y,x2-x);c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-9*Math.cos(a-.48),y2-9*Math.sin(a-.48));c.lineTo(x2-9*Math.cos(a+.48),y2-9*Math.sin(a+.48));c.closePath();c.fillStyle=color;c.fill()}
function ellipse(c,x,y,rx,ry,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,Math.PI*2);c.fillStyle='#81c5bd55';c.fill();c.strokeStyle='#a6e0d4';c.lineWidth=1.5;c.stroke()}
function arcArrow(c,x,y,r,a,b,color){c.beginPath();c.arc(x,y,r,a,b,true);c.strokeStyle=color;c.lineWidth=1.7;c.stroke();arrow(c,x+Math.cos(b+.13)*r,y+Math.sin(b+.13)*r,x+Math.cos(b)*r,y+Math.sin(b)*r,color,1.7)}
function tide(c,friction=false){const x=245,y=149,r=77,m=552,my=149;line(c,46,y,614,y,'#63897e',1,[4,5]);ellipse(c,x,y,120,83,friction?-.38:0);planet(c,x,y,r,true);planet(c,m,my,26,false);text(c,'ERDE',x,268,'#d4eae3',12,'center','700');text(c,'MOND',m,202,'#d4eae3',12,'center','700');if(!friction){arrow(c,139,y,86,y,'#ebb27d',2.5);arrow(c,352,y,405,y,'#ebb27d',2.5);text(c,'Flutberg',110,113,'#bfe9df',15,'center','700');text(c,'Flutberg',381,113,'#bfe9df',15,'center','700');text(c,'Niedrigwasser',x,45,'#bfe9df',13);line(c,x,52,x,65,'#bfe9df');text(c,'Niedrigwasser',x,252,'#bfe9df',13);text(c,'B',x-r+9,y-8,'#fff',15,'center','700');text(c,'Z',x,y-8,'#fff',15,'center','700');text(c,'A',x+r-9,y-8,'#fff',15,'center','700');circle(c,x-r,y,3,'#f6cb96');circle(c,x,y,3,'#f6cb96');circle(c,x+r,y,3,'#f6cb96');text(c,'Mondgravitation nimmt zum Mond hin zu',328,298,'#adcfc6',13)}else{line(c,x-124*Math.cos(.38),y+124*Math.sin(.38),x+124*Math.cos(.38),y-124*Math.sin(.38),'#9ce0ce',1,[4,4]);arcArrow(c,x,y,102,2.5,1.2,'#e9b37e');text(c,'Erdrotation',x-63,278,'#e9b37e',14);line(c,351,103,394,63,'#99d6c9');text(c,'Verschobener Flutberg',401,51,'#c6e7dc',14,'center','700');arrow(c,m,117,m,67,'#ebb27d',2.5);text(c,'Bahnbewegung',m,51,'#ebb27d',13);text(c,'Drehimpuls von der Erde zur Mondbahn',337,300,'#b7d6cc',13)}}
function drawFigures() {
  for (const el of document.querySelectorAll('.aw-figure canvas[data-type]')) {
    const isBary = el.dataset.type === 'bary';
    const w = isBary ? 420 : 650;
    const h = isBary ? 125 : 310;

    el.width = w * 2;
    el.height = h * 2;

    const c = el.getContext('2d');
    c.scale(2, 2);

    if (isBary) {
      bary(c, Number(el.dataset.case));
    } else {
      tide(c, el.dataset.type === 'friction');
    }
  }
}

drawFigures();

new MutationObserver(drawFigures).observe(
  document.documentElement,
  {
    attributes: true,
    attributeFilter: ['data-theme']
  }
);

})();
