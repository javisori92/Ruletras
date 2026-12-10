let themeDecorFrame=0;
function themeDecorSchedule(){
 if(themeDecorFrame)return;
 themeDecorFrame=requestAnimationFrame(()=>{themeDecorFrame=0;themeDecorRender();});
}
let studioLastGeometry='';
function studioBannerBox(scene){
 if(scene!=='home')return null;
 const hero=$('appHero');if(!hero.getClientRects().length)return null;
 const {x,y}=hero.getBoundingClientRect(),width=hero.clientWidth,height=hero.clientHeight;
 return width>0&&height>0?{x:x+hero.clientLeft,y:y+hero.clientTop,width,height}:null;
}
function studioAssetMarkup(theme,l,w,h){
 const size=Math.min(w,h)*l.size/100;
 const bitmap=theme.assets?.[l.asset]??RuletrasThemeStudio.stockPng[l.asset];
 const contents=bitmap?
   '<image width="100" height="100" preserveAspectRatio="xMidYMid meet" href="'+RuletrasThemeStudio.imageHref(bitmap)+'"/>':
   RuletrasThemeStudio.art[l.asset]??'';
 return `<g transform="translate(${w*l.x/100} ${h*l.y/100}) rotate(${l.angle}) scale(${size/100}) translate(-50 -50)" opacity="${l.opacity*.01}">${contents}</g>`;
}
function studioPaintBanner(theme,items,banner){
 const hero=$('appHero'),layer=$('themeBannerArt'),wash=$('themeBannerWash');
 const on=!!banner&&items.length>0;
 hero.toggleAttribute('data-theme-banner-art',on);
 layer.toggleAttribute('hidden',!on);wash.hidden=!on;
 if(!on){layer.replaceChildren();return;}
 // The copy's existing gradient becomes a separate background under the images.
 const copy=hero.querySelector('.app-hero-copy'),r=copy.getBoundingClientRect();
 const film=getComputedStyle(copy).getPropertyValue('--hero-copy-film').trim();
 Object.assign(wash.style,{backgroundImage:film||'none',left:(r.x-banner.x)+'px',top:(r.y-banner.y)+'px',width:r.width+'px',height:r.height+'px'});
 layer.setAttribute('viewBox','0 0 '+banner.width+' '+banner.height);
 layer.innerHTML=items.map(x=>studioAssetMarkup(theme,x,banner.width,banner.height)).join('');
}
function studioTellLayout(scene,width,height,banner){
 if(!themePreviewMode)return;
 const data={type:'ruletras-look-layout',scene,width,height,banner};
 const sig=JSON.stringify(data);if(sig===studioLastGeometry)return;
 studioLastGeometry=sig;window.parent.postMessage(data,'*');
}
function studioPaintViewBackground(fill){
 const root=document.documentElement;
 document.body.toggleAttribute('data-theme-view-bg',!!fill);
 root.toggleAttribute('data-theme-view-bg',!!fill);
 if(!fill){root.style.removeProperty('--studio-view-bg');return;}
 const light=themeMix('#191521',fill,.43), shade=themeMix('#130f18',fill,.19);
 root.style.setProperty('--studio-view-bg','radial-gradient(ellipse at 66% 6%,'+light+','+shade+' 76%)');
}
function themeDecorRender(){
 const layer=$('themeDecorLayer'),mask=$('themeDecorMask'),artwork=$('themeDecorArtwork');
 const scene=document.body.dataset.appView;
 const width=document.documentElement.clientWidth,height=document.documentElement.clientHeight;
 const d=width>860?'wide':'compact',banner=studioBannerBox(scene);
 const theme=themePreviewOverride??ruletrasThemes.items[currentRuletrasTheme];
 const entry=theme?.scenes?.[scene]?.[d];
 studioPaintViewBackground(theme?.backgrounds?.[scene]?.[d]);
 studioTellLayout(scene,width,height,banner);
 document.body.toggleAttribute('data-theme-custom-decor',Array.isArray(entry));
 const bannerItems=entry?.filter(l=>l.area==='banner')??[], pageItems=entry?.filter(l=>l.area!=='banner')??[];
 studioPaintBanner(theme,bannerItems,banner);
 if(!pageItems.length||!width||!height){layer.setAttribute('hidden','');artwork.replaceChildren();return;}
 layer.removeAttribute('hidden');
 layer.setAttribute('viewBox','0 0 '+width+' '+height);
 const protectedElements=document.querySelectorAll('#board,#editBoard,#catBoard,#heroTiles,#wheel,.clue,.app-hero-copy h1,.app-hero-copy p,.podium,.host-copy,.prize-sleeve,.prize-card-paper,button,input,textarea,select,summary,.app-page h1,.app-section-bar h2');
 const boxes=[`<rect width="${width}" height="${height}" fill="white"/>`];
 for(const el of protectedElements){
   if(!el.getClientRects().length||getComputedStyle(el).visibility==='hidden')continue;
   const {x,y,width:w,height:h}=el.getBoundingClientRect();
   if(w<=0||h<=0||x+w<0||y+h<0||x>width||y>height)continue;
   boxes.push(`<rect x="${x-4}" y="${y-4}" width="${w+8}" height="${h+8}" rx="5" fill="black"/>`);
 }
 if(banner&&bannerItems.length){
   // The page plane cannot paint over a banner which has its own decoration plane.
   boxes.push(`<rect x="${banner.x-2}" y="${banner.y-2}" width="${banner.width+4}" height="${banner.height+4}" fill="black"/>`);
 }
 mask.innerHTML=boxes.join('');
 artwork.innerHTML=pageItems.map(l=>studioAssetMarkup(theme,l,width,height)).join('');
}
function installThemeDecor(){
 window.addEventListener('resize',themeDecorSchedule,{passive:true});
 window.addEventListener('scroll',()=>{if(themePreviewOverride||ruletrasThemes.items[currentRuletrasTheme])themeDecorSchedule();},{passive:true,capture:true});
 document.addEventListener('toggle',()=>{if(themePreviewOverride||ruletrasThemes.items[currentRuletrasTheme])themeDecorSchedule();},true);
 if(typeof ResizeObserver==='function'){
   const ob=new ResizeObserver(themeDecorSchedule);
   ob.observe($('appHero'));ob.observe($('appHero').querySelector('.app-hero-copy'));
 }
 new MutationObserver(themeDecorSchedule).observe(document.body,{attributes:true,attributeFilter:['data-app-view','data-wheel-view','data-dock-state','data-solve-fade','data-final-typing']});
}
function themeNowId(){return themeResolve(ruletrasThemes,themeMadridDay());}
function themeFreshId(){return 't-'+(typeof crypto.randomUUID==='function'?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10));}
function themeFileOptions(){
 const input=$('themeFileChoice'),current=input.value;
 const options=[['standard','Estándar'],['christmas','Navideño'],...Object.entries(ruletrasThemes.items).map(([id,t])=>[id,t.name])];
 input.replaceChildren(...options.map(([id,name])=>new Option(name,id)));
 input.value=current&&options.some(([id])=>id===current)?current:themeNowId();
}
function themeDesktopComputer(nav=window.navigator){
 const ua=nav.userAgent??'';
 if(nav.userAgentData?.mobile===true||/Android|iPhone|iPad|iPod|Mobile/i.test(ua))return false;
 if(/Mac/i.test(nav.platform??'')&&nav.maxTouchPoints>1)return false;
 return /Windows NT|Macintosh|X11|CrOS|Linux.*x86_64/i.test(ua);
}
function installThemeTransfer(){
 $('themeStudioLink').hidden=!themeDesktopComputer();
 $('themeExport').onclick=()=>{
   const id=$('themeFileChoice').value;
   const t=id==='standard'?{...RuletrasThemeStudio.defaultTheme,name:'Estándar'}:id==='christmas'?RuletrasThemeStudio.christmasTheme:ruletrasThemes.items[id];
   if(t)RuletrasThemeStudio.download(RuletrasThemeStudio.pack(t,ruletrasThemes.cal[id]));
 };
 $('themeImport').onclick=()=>$('themeImportFile').click();
 $('themeImportFile').addEventListener('change',async e=>{
   const f=e.target.files?.[0];e.target.value='';if(!f)return;
   try{
     if(Object.keys(ruletrasThemes.items).length>=30)throw Error('Puedes guardar hasta 30 temas.');
     const pack=await RuletrasThemeStudio.load(f), id=themeFreshId();
     const theme=pack.theme, names=new Set(['Estándar','Navideño',...Object.values(ruletrasThemes.items).map(t=>t.name)]);
     const base=theme.name;
     for(let i=2;names.has(theme.name);i++){const suffix=' ('+i+')';theme.name=base.slice(0,32-suffix.length)+suffix;}
     const cal={...ruletrasThemes.cal};
     if(pack.calendar)cal[id]={...pack.calendar,on:false};
     if(themeCommit({...ruletrasThemes,items:{...ruletrasThemes.items,[id]:theme},cal},'Tema importado. Elígelo en Apariencia para aplicarlo.')){
       themeChoices();themeCalendarRows();$('themeFileChoice').value=id;
     }
   }catch(error){themeReport(error instanceof SyntaxError?'No parece un archivo JSON de tema.':error.message,true);}
 });
}
