// Modified for Soda Night, 2026-12-01. GPL-3.0-or-later; see LICENSE.md and CHANGES.md.
/* Presentation only: retain original color identities for saves and matching. */
function candyColor(color) {
 var map={'#e74c3c':'#f071a6','#f1c40f':'#ffba72','#3498db':'#9293f2','#2ecc71':'#acdb67','rgb(231,76,60)':'#f071a6','rgb(241,196,15)':'#ffba72','rgb(52,152,219)':'#9293f2','rgb(46,204,113)':'#acdb67'};
 return map[color] || color;
}
function gummyPath(points,r) {
 ctx.beginPath();
 points.forEach(function(p,i){
  var prev=points[(i+points.length-1)%points.length],next=points[(i+1)%points.length];
  var d1=Math.hypot(prev.x-p.x,prev.y-p.y),d2=Math.hypot(next.x-p.x,next.y-p.y);
  var t1=Math.min(r/d1,.3),t2=Math.min(r/d2,.3);
  var x=p.x+(prev.x-p.x)*t1,y=p.y+(prev.y-p.y)*t1;
  if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  ctx.quadraticCurveTo(p.x,p.y,p.x+(next.x-p.x)*t2,p.y+(next.y-p.y)*t2);
 });ctx.closePath();
}
function drawGummy(points,color,height) {
 ctx.save();
 var cx=0,cy=0;points.forEach(function(p){cx+=p.x/points.length;cy+=p.y/points.length;});
 var gap=Math.min(1.6*settings.scale,height*.1);
 points=points.map(function(p){var d=Math.hypot(p.x-cx,p.y-cy);return {x:p.x+(cx-p.x)*gap/d,y:p.y+(cy-p.y)*gap/d};});
 var ys=points.map(function(p){return p.y;}),lo=Math.min.apply(null,ys),hi=Math.max.apply(null,ys);
 var g=ctx.createLinearGradient(0,lo,0,hi+1);g.addColorStop(0,'#fff2f7');g.addColorStop(.15,color);g.addColorStop(.55,color);g.addColorStop(1,'#ffffff');
 gummyPath(points,Math.max(2,height*.23));ctx.shadowColor=color;ctx.shadowBlur=7*settings.scale;ctx.fillStyle=g;ctx.fill();
 ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.2*settings.scale;ctx.stroke();ctx.clip();
 var gloss=ctx.createLinearGradient(0,lo,0,hi+1);gloss.addColorStop(0,'rgba(255,255,255,.5)');gloss.addColorStop(.35,'rgba(255,255,255,0)');gloss.addColorStop(1,'rgba(40,0,65,.16)');ctx.fillStyle=gloss;ctx.fill();
 for(var i=0;i<3;i++){var p=points[i%points.length],x=cx+(p.x-cx)*.55,y=cy+(p.y-cy)*.55;ctx.beginPath();ctx.arc(x,y,Math.max(1,height*.075),0,Math.PI*2);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=.7;ctx.stroke();}
 ctx.restore();
}
function drawMascot(x,y,r,angle){
 var points=[];for(var i=0;i<6;i++){var p=rotatePoint(0,r,angle+i*60);points.push({x:x+p.x,y:y+p.y});}drawGummy(points,'#f071a6',r*.8);
 ctx.save();ctx.translate(x,y);ctx.fillStyle='#301733';
 [-1,1].forEach(function(side){ctx.beginPath();ctx.ellipse(side*r*.28,-r*.08,r*.085,r*.12,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(side*r*.28-r*.018,-r*.12,r*.027,0,Math.PI*2);ctx.fill();ctx.fillStyle='#301733';});
 ctx.beginPath();ctx.arc(0,r*.12,r*.12,0,Math.PI);ctx.fill();ctx.fillStyle='#ffb7d3';[-1,1].forEach(function(side){ctx.beginPath();ctx.ellipse(side*r*.46,r*.14,r*.1,r*.055,0,0,Math.PI*2);ctx.fill();});ctx.restore();
}
clearGameBoard=function(){
 var w=trueCanvas.width,h=trueCanvas.height;
 var g=ctx.createRadialGradient(w/2,h/2,10,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'#124b38');g.addColorStop(.6,'#062e23');g.addColorStop(1,'#021b17');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 for(var i=0;i<24;i++){var x=i%2?w-(12+i*17)%Math.max(30,w*.16):(12+i*19)%Math.max(30,w*.16),y=(i*137+45)%h,r=(4+i%5*2)*settings.scale;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.strokeStyle='rgba(174,255,209,.35)';ctx.lineWidth=1;ctx.stroke();ctx.beginPath();ctx.arc(x-r*.3,y-r*.4,r*.18,0,Math.PI*2);ctx.fillStyle='#c9ffe2';ctx.fill();}
};
drawScoreboard=function(){
 document.getElementById('gummyScore').textContent=String(score).padStart(5,'0');
 if(gameState===0)renderText(trueCanvas.width/2,trueCanvas.height/2+135*settings.scale,23,'#dcffe9',(settings.platform==='mobile' ? 'Tap to play' : 'Press Enter to start'),'px sans-serif');
};
renderBeginningText=function(){};

$(function(){
 $(".legal-footer").on("mousedown touchstart click",function(event){event.stopPropagation();});
 document.getElementById('controlHint').textContent = settings.platform==='mobile' ? 'Tap left or right to rotate · Tap ⏸ to pause' : '← → Rotate · ↓ Drop faster · Space: Pause';
 var retry=document.getElementById('gummyRetry');
 retry.addEventListener('click',function(event){
  event.stopPropagation();
  if(gameState!==2)return;
  clearSaveState();init();canRestart=false;
  $('#gameoverscreen').stop(true,true).hide();
  document.getElementById('canvas').className='';
  retry.blur();
 });
 retry.addEventListener('keydown',function(event){event.stopPropagation();});
});
var originalGameOverDisplay=gameOverDisplay;
gameOverDisplay=function(){
 originalGameOverDisplay();
 document.getElementById('gummyRetry').focus({preventScroll:true});
};
