/* One steady plate for the palette preview: no game state, audio, clock, AI or spinning. */
function drawThemeStillWheel(){
 if(!themePreviewMode||document.body.dataset.themeShot!=='game')return;
 const canvas=$('wheel'),ctx=canvas.getContext('2d'),{width:w,height:h}=canvas.getBoundingClientRect();
 if(!ctx||w<1||h<1)return;
 const scale=Math.min(devicePixelRatio||1,2),angle=pegStep/2;
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
 const r=Math.min(w*.47,h*.94),y=h-4;
 paintMainDisc(ctx,{x:w/2,y,r,p:-Math.PI/2},sampleHomeWheel(),angle,angle,true);
}
function showThemeStillWheel(){
 appGo('game',false);
 Object.assign(document.body.dataset,{wheelView:'wheel',dockState:'idle',aiDriving:'0',prizeShow:'',themeShot:'game'});
 $('phase').textContent='Panel de ejemplo';
 $('clue').textContent='En el plató';
 $('counter').textContent='';$('turnClock').hidden=true;$('finalLettersStrip').hidden=true;
 $('board').innerHTML=tileRows(layout('VAMOS A JUGAR'),{preview:true});
 const hint=new Set(['A','J','R']);
 $('board').querySelectorAll('[data-panel-letter]').forEach(e=>{if(!hint.has(e.dataset.panelLetter))e.remove();});
 const stands=$('podiums');
 stands.hidden=false;stands.dataset.seats='3';
 stands.innerHTML=[['Laura','150'],['Mario','100'],['Clara','75']].map(([name,score])=>
  '<div class="podium"><div class="player-ribbon"><div class="podium-caption"><span class="name">'+name+'</span></div></div>'+
  podiumFaceMarkup(score,'Saldo de ejemplo: ')+
  '<span class="seatmeta plain" aria-hidden="true"></span></div>').join('');
 $('wtitle').textContent='Ruleta principal';$('wmode').textContent='24 gajos';
 $('wheel').setAttribute('aria-label','Ruleta principal parada');
 $('wheelbox').hidden=false;
 requestAnimationFrame(drawThemeStillWheel);
}
