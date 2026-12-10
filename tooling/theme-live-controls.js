function createRuletrasLook(host,makeSource,{demoWheel=false}={}){
 const frame=document.createElement('iframe');
 frame.title='Vista real de Ruletras';frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('tabindex','-1');frame.setAttribute('scrolling','no');
 frame.style.cssText='display:block;position:absolute;inset:0 auto auto 0;border:0;transform-origin:top left;pointer-events:none;background:#191624';
 host.append(frame);
 let scene='home',device='compact',theme=null,ready=false,started=false,suspended=false;
 function post(){
   if(!ready||!theme)return;
   frame.contentWindow?.postMessage(suspended?{type:'ruletras-look-pause'}:
     {type:'ruletras-paint-theme',scene,theme,liveGame:demoWheel&&scene==='game'},'*');
 }
 function size(){
   const w=device==='compact'?390:1280,h=device==='compact'?844:800;
   const scale=Math.min(host.clientWidth/w,610/h);
   frame.style.width=w+'px';frame.style.height=h+'px';frame.style.transform='scale('+scale+')';
   frame.style.left=Math.max(0,(host.clientWidth-w*scale)/2)+'px';
   host.style.height=h*scale+'px';
   host.style.setProperty('--look-width',w*scale+'px');host.style.setProperty('--look-height',h*scale+'px');
 }
 frame.addEventListener('load',()=>{if(started){ready=true;post();}});
 new ResizeObserver(size).observe(host);
 return {
   update(data,s,d){
     theme=data;scene=s;device=d;suspended=false;
     if(!started){const source=makeSource();started=true;if(source.srcdoc)frame.srcdoc=source.srcdoc;else frame.src=source.src;}
     size();post();
   },suspend(){if(!suspended){suspended=true;post();}},frame,size
 };
}
