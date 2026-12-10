/* Shared by Ruletras and the standalone theme studio. Artwork is an allow-list, not imported HTML. */
const RuletrasThemeStudio=(()=>{
 const screens={home:'Menú principal',panels:'Paneles',setup:'Configurar partida',game:'Plató',editor:'Editor de paneles',settings:'Ajustes',records:'Récords',data:'Importar y exportar'};
 const labels={snow:'Copo',stars:'Destellos',tree:'Abeto',snowman:'Muñeco de nieve',garland:'Guirnalda',hat:'Gorro de Papá Noel',snowbank:'Nieve del suelo',holly:'Acebo',sun:'Sol',waves:'Olas',confetti:'Confeti'};
 const art={
 snow:'<g fill="none" stroke="#fff5ed" stroke-width="3" stroke-linecap="round"><path d="M50 12v76M17 31l66 38M17 69l66-38M42 20l8 7 8-7m-16 60 8-7 8 7M22 40l10-1-2-10m40 42-2-10 10-1M23 60l9 1-2 10m40-42-2 10 10 1"/><circle cx="50" cy="50" r="6"/></g>',
 stars:'<g fill="#ffdb9c"><path d="M58 10Q61 35 85 38Q61 42 58 66Q55 42 30 38Q55 35 58 10ZM24 48Q26 61 39 64Q26 66 24 79Q22 66 9 64Q22 61 24 48ZM77 61q2 9 11 11q-9 2-11 11q-2-9-11-11q9-2 11-11Z"/><circle cx="24" cy="23" r="2"/><circle cx="52" cy="82" r="2"/></g>',
 tree:'<path d="M50 17 70 44H62l17 20H70l18 19Q50 94 12 83l18-19h-9l17-20h-8Z" fill="#426d55"/><path d="M49 10l2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#ffd387"/><path d="M33 44q17 8 33 0M26 64q24 12 48 0M20 81q32 10 60 0" fill="none" stroke="#e9f1d8" stroke-opacity=".8" stroke-width="2.5"/><path d="M46 89h8v8h-8" fill="#b2826c"/><g fill="#ffc984"><circle cx="45" cy="42" r="2.8"/><circle cx="60" cy="64" r="2.5"/><circle cx="40" cy="77" r="2.5"/></g>',
 snowman:'<ellipse cx="50" cy="78" rx="26" ry="19" fill="#e1edf1"/><circle cx="50" cy="46" r="19" fill="#fff5ed"/><path d="M30 33l40 1m-33-2 4-16h18l4 16" stroke="#60495e" stroke-width="7" stroke-linecap="round"/><path d="M35 61q15 7 29-1l5 13" fill="none" stroke="#d65964" stroke-width="7"/><path d="m52 48 17 4-17 4Z" fill="#ff9c52"/><g fill="#523b51"><circle cx="44" cy="44" r="2"/><circle cx="54" cy="43" r="2"/><circle cx="49" cy="75" r="2"/><circle cx="49" cy="85" r="2"/></g>',
 garland:'<path d="M0 21q50 41 100 0M0 29q50 47 100 0" fill="none" stroke="#e4af78" stroke-width="1.8"/><path d="M3 19l17 4m-13-2 12 10m-3-6 14 2m64-8-17 6m14-4-12 10m3-6-14 3" fill="none" stroke="#a9c49b" stroke-width="2.5" stroke-linecap="round"/><g fill="#ffdb96"><circle cx="15" cy="39" r="3"/><circle cx="32" cy="50" r="3"/><circle cx="50" cy="54" r="4"/><circle cx="68" cy="50" r="3"/><circle cx="85" cy="39" r="3"/></g><path d="M34 51v11m32-11v8" stroke="#f7c999"/><circle cx="34" cy="67" r="5" fill="#ec7d83"/><circle cx="66" cy="64" r="4" fill="#efb26f"/>',
 hat:'<path d="M21 71q9-42 43-49 14 1 17 11-9-3-15 6l12 28Z" fill="#d44461"/><path d="M24 71q27-14 53-4" fill="none" stroke="#fff4e8" stroke-width="12" stroke-linecap="round"/><circle cx="83" cy="34" r="8" fill="#fff4e8"/>',
 snowbank:'<path d="M-3 52Q12 39 31 50T63 45q16-10 40 4v16H-3Z" fill="#f3e8ec"/><path d="M-3 57q28-8 49-3t57-5" fill="none" stroke="#cbdceb" stroke-width="1.5"/>',
 holly:'<path d="M51 53q-24 0-40-26 9 5 12 1-2-8-5-13 13 6 19 1 3 6 15 34m2 3q7-23 32-37-4 10 4 12-6 6-4 13-16-2-30 12" fill="#669675"/><path d="M22 23q18 17 30 30m29-27Q60 43 54 53" fill="none" stroke="#b6cb9d" stroke-width="1.5"/><g fill="#df6171"><circle cx="48" cy="54" r="6"/><circle cx="58" cy="50" r="6"/><circle cx="55" cy="60" r="6"/></g>',
 sun:'<g fill="none" stroke="#ffd98c" stroke-width="4" stroke-linecap="round"><circle cx="50" cy="50" r="19" fill="#f8ab52"/><path d="M50 12v9m0 58v9M12 50h9m58 0h9M23 23l7 7m40 40 7 7m0-54-7 7M30 70l-7 7"/></g>',
 waves:'<g fill="none" stroke-linecap="round" stroke-width="4"><path d="M5 38q12-10 23 0t22 0t22 0t23 0M5 60q12-10 23 0t22 0t22 0t23 0" stroke="#7ed8e6"/><path d="M10 73q12-10 23 0t22 0t22 0" stroke="#d1fbef"/></g>',
 confetti:'<g fill="none" stroke-width="4" stroke-linecap="round"><path d="m23 35 7-10m46 20 9-5M55 75l7 9" stroke="#ffc981"/><path d="m13 58 9 6m39-38-2-9m13 52 10 3" stroke="#ea86a0"/><path d="m44 41-4 10m-3 22-4 8m32-30 5-7" stroke="#89c4bb"/></g>'
 };
 const hex=s=>typeof s==='string'&&/^#[a-f0-9]{6}$/i.test(s)?s.toLowerCase():null;
 const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const clamp=(n,min,max,d)=>typeof n==='number'&&Number.isFinite(n)?Math.min(max,Math.max(min,n)):d;
 const devices=['compact','wide'];
 const maxLayers=24;
 const stockPng=typeof ruletrasChristmasPng!=='undefined'?ruletrasChristmasPng:Object.freeze({});
 const pngOriginalNames=Object.fromEntries(Object.entries(stockPng).map(([id,item])=>[id,item.name]));
 Object.assign(labels,pngOriginalNames);
 const pngLimit=360000, pngTotalLimit=1350000, maxPng=8, packLimit=1550000;
 const pngId=/^png-[a-z0-9-]{1,60}$/;
 const pngSignature=[137,80,78,71,13,10,26,10];
 function pngInfo(bytes,maxDimension=4096,allowAnimation=false){
   if(bytes.length<45||!pngSignature.every((n,i)=>bytes[i]===n))return null;
   const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
   const get=(p)=>d.getUint32(p);
   if(get(8)!==13||get(12)!==0x49484452)return null; // IHDR
   const width=get(16),height=get(20);
   if(!width||!height||width>maxDimension||height>maxDimension)return null;
   let idat=false;
   for(let p=8;p+12<=bytes.length;){
     const n=get(p),tag=get(p+4),end=p+12+n;
     if(end>bytes.length)return null;
     if(!allowAnimation&&[0x6163544c,0x6663544c,0x66644154].includes(tag))return null; // APNG
     if(tag===0x49444154)idat=true;  // IDAT
     if(tag===0x49454e44)return n===0&&idat&&end===bytes.length?{width,height}:null;
     p=end;
   }
   return null;
 }
 const safeImageCache=new Map();
 function pngFromBase64(raw){
   if(typeof raw!=='string'||raw.length>pngLimit||raw.length%4||!/^iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/.test(raw))return null;
   if(safeImageCache.has(raw))return safeImageCache.get(raw);
   let info=null;
   try{info=pngInfo(Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),1280);}
   catch{}
   if(info){if(safeImageCache.size>=8)safeImageCache.delete(safeImageCache.keys().next().value);safeImageCache.set(raw,info);}
   return info;
 }
 function sanitizeImages(input){
   const out=Object.create(null);let sum=0;
   for(const [id,p] of Object.entries(input??{}).slice(0,maxPng)){
     if(!pngId.test(id)||!p||typeof p.data!=='string'||sum+p.data.length>pngTotalLimit)continue;
     const info=pngFromBase64(p.data);if(!info)continue;
     sum+=p.data.length;
     out[id]={name:(typeof p.name==='string'?p.name.trim().slice(0,40):'')||'Imagen PNG',data:p.data,width:info.width,height:info.height};
   }
   return out;
 }
 function imageHref(p){return 'data:image/png;base64,'+p.data;}
 async function preparePng(file){
   if(!file||file.size>8*1024*1024)throw Error('Selecciona un PNG de hasta 8 MB.');
   const bytes=new Uint8Array(await file.arrayBuffer());
   const info=pngInfo(bytes,4096,true);
   if(!info)throw Error('Elige un PNG válido de hasta 4096 × 4096 píxeles.');
   const img=new Image(),url=URL.createObjectURL(new Blob([bytes],{type:'image/png'}));
   try{
     img.src=url;await img.decode();
     const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:true});
     if(!ctx)throw Error('Este navegador no puede preparar la imagen.');
     for(const limit of [1280,1024,840,640,500,384]){
       const scale=Math.min(1,limit/Math.max(info.width,info.height));
       canvas.width=Math.max(1,Math.round(info.width*scale));canvas.height=Math.max(1,Math.round(info.height*scale));
       ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
       const raw=canvas.toDataURL('image/png').split(',')[1];
       if(raw&&raw.length<=pngLimit&&pngFromBase64(raw))return {name:file.name.replace(/\.png$/i,'').trim().slice(0,40)||'Imagen PNG',data:raw,width:canvas.width,height:canvas.height};
     }
     throw Error('Esta imagen es demasiado compleja. Prueba con un PNG más pequeño.');
   }finally{URL.revokeObjectURL(url);}
 }
 const defaultTheme={name:'Mi tema',base:'standard',main:'#314e78',accent:'#91d2e8',surface:null,control:'#314e78',wheel:'#314e78',scenes:{},backgrounds:{},assets:{}};
 const christmasTheme={...defaultTheme,name:'Navideño',base:'christmas',main:'#6f2638',accent:'#ffe1a3'};
 function normalizeTheme(t){
   if(!t||typeof t.name!=='string'||!t.name.trim())throw Error('El tema no tiene nombre.');
   // Older files inherited missing fills from the main colour. Materialise that look once.
   const baseFill=hex(t.surface)??hex(t.main)??defaultTheme.main;
   const out={name:t.name.trim().slice(0,32),base:t.base==='christmas'?'christmas':'standard',main:baseFill,accent:hex(t.accent)??defaultTheme.accent,surface:null,control:hex(t.control)??baseFill,wheel:hex(t.wheel)??baseFill,scenes:{},backgrounds:{},assets:sanitizeImages(t.assets)};
   for(const scene of Object.keys(screens))for(const d of devices){
     const fill=hex(t.backgrounds?.[scene]?.[d]);if(fill)(out.backgrounds[scene]??={})[d]=fill;
     const layer=t.scenes?.[scene]?.[d];
     if(!Array.isArray(layer))continue;
     (out.scenes[scene]??={})[d]=layer.slice(0,maxLayers).filter(p=>p&&(has(art,p.asset)||has(out.assets,p.asset)||has(stockPng,p.asset))).map(p=>({
       asset:p.asset,area:scene==='home'&&p.area==='banner'?'banner':'screen',x:clamp(p.x,0,100,50),y:clamp(p.y,0,100,50),
       size:clamp(p.size,2,has(out.assets,p.asset)||has(stockPng,p.asset)?400:70,12),opacity:clamp(p.opacity,0,100,70),angle:clamp(p.angle,-180,180,0)
     }));
   }
   return out;
 }
 function monthDay(s){
   if(typeof s!=='string'||!/^\d{2}-\d{2}$/.test(s))return null;
   const [m,d]=s.split('-').map(Number);
   return m>=1&&m<=12&&d>=1&&d<=new Date(Date.UTC(2024,m,0)).getUTCDate()?s:null;
 }
 function pack(theme,calendar=null){
   const start=monthDay(calendar?.start),end=monthDay(calendar?.end);
   return {format:'ruletras-theme',version:1,theme:normalizeTheme(theme),calendar:start&&end?{start,end,on:!!calendar.on}:null};
 }
 function unpack(raw){
   if(!raw||raw.format!=='ruletras-theme'||raw.version!==1)throw Error('Elige un archivo de tema de Ruletras compatible.');
   return pack(raw.theme,raw.calendar);
 }
 function preset(scene,d){
   const wide=d==='wide';
   const p=(asset,x,y,size,opacity,angle=0,area='screen')=>({asset,x,y,size,opacity,angle,area});
   if(scene==='home')return [
     p('christmas-hero-garland',wide?76:69,wide?20:19,wide?195:110,95,0,'banner'),
     p('christmas-hero-flakes',wide?71:69,27,wide?172:95,90,0,'banner'),
     p('christmas-hero-tree',wide?59:43,wide?78:39,wide?44:24,94,0,'banner'),
     p('christmas-hero-snowman',wide?92:89,wide?77:34,wide?39:23,96,0,'banner'),
     p('christmas-hero-hat',wide?83:85,wide?26:18,wide?28:18,96,-12,'banner'),
     p('christmas-hero-snow',50,99,wide?380:150,86,0,'banner')
   ];
   if(scene==='game')return [
     p('christmas-room-garland',wide?89:78,7,wide?62:78,62),
     p('christmas-host-sprig',wide?44:85,wide?37:42,wide?17:25,72),
     p('christmas-wheel-sparks-left',wide?57:8,69,wide?28:34,78),
     p('christmas-wheel-sparks-right',wide?93:91,71,wide?28:35,76),
     p('christmas-studio-figures',wide?50:50,94,wide?104:96,76),
     p('christmas-studio-ground',50,100,wide?194:100,68)
   ];
   return [p('christmas-room-garland',wide?82:78,wide?10:7,wide?66:76,72),
           p('christmas-corner',wide?9:16,wide?8:9,wide?29:51,63)];
 }
 function svg(asset){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+art[asset]+'</svg>';}
 function filename(name){return 'Ruletras_Tema_'+name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'_').replace(/^_|_$/g,'')+'.json';}
 function download(data){const text=JSON.stringify(data,null,2);const u=URL.createObjectURL(new Blob([text],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=filename(data.theme.name);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);}
 async function load(file){if(!file||file.size>packLimit)throw Error('El archivo de tema supera el límite de 1,55 MB.');return unpack(JSON.parse(await file.text()));}
 return {screens,labels,art,stockPng,devices,maxLayers,defaultTheme,christmasTheme,normalizeTheme,pack,unpack,preset,svg,download,load,preparePng,imageHref,maxPng,pngTotalLimit,pngInfo};
})();
