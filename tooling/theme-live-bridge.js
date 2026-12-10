/* Private and read-only preview. Theme payloads come from the embedding editor, never from URLs. */
const themePreviewMode=window.parent!==window&&(new URLSearchParams(location.search).get('themePreview')==='1'||!!document.querySelector('meta[name="ruletras-live-preview"]'));
let themePreviewOverride=null,themeDemoTimer=0,themeDemoRound=0,themeDemoFinishedAt=0;
const themeDemoPlayers=[{name:'Laura',ai:true,level:'Intermedio'},{name:'Mario',ai:true,level:'Intermedio'},{name:'Clara',ai:true,level:'Intermedio'}];
const themeDemoPanels=[
 ['En el plató','QUE GIRE LA RULETA'],
 ['Una tarde de juegos','ESTAMOS LISTOS PARA JUGAR'],
 ['Compartiendo afición','UN CONCURSO DE LETRAS']
];
function startThemeDemoRound(){
 appSession=true;appJoiningRings=true;appMatchNarration=false;
 const i=themeDemoRound++%themeDemoPanels.length;
 game('normal',{panel:themeDemoPanels[i],players:setup(themeDemoPlayers),turn:i});
 themeDemoFinishedAt=0;
}
function startThemeDemo(){
 delete document.body.dataset.themeShot;
 document.body.dataset.themeDemo='true';appGo('game',false);startThemeDemoRound();
 clearInterval(themeDemoTimer);
 themeDemoTimer=setInterval(()=>{
   if(!S?.end||document.hidden||appView!=='game')return;
   if(!themeDemoFinishedAt)themeDemoFinishedAt=Date.now();
   if(Date.now()-themeDemoFinishedAt>4000)startThemeDemoRound();
 },550);
}
function stopThemeDemo(){
 clearInterval(themeDemoTimer);themeDemoTimer=0;
 if(document.body.dataset.themeDemo!=='true')return;
 delete document.body.dataset.themeDemo;appLeave(true);S=null;
}
function installThemePreviewBridge(){
 if(!themePreviewMode)return;
 window.addEventListener('resize',drawThemeStillWheel,{passive:true});
 let lastScene='';
 window.addEventListener('message',e=>{
   if(e.source!==window.parent)return;
   if(e.data?.type==='ruletras-look-pause'){
     if(document.body.dataset.themeDemo==='true'){stopThemeDemo();lastScene='';}
     return;
   }
   if(e.data?.type!=='ruletras-paint-theme')return;
   const scene=e.data.scene;
   if(!Object.hasOwn(RuletrasThemeStudio.screens,scene))return;
   try{themePreviewOverride=RuletrasThemeStudio.normalizeTheme(e.data.theme);}
   catch{return;}
   const wantsDemo=scene==='game'&&e.data.liveGame===true;
   const sceneKey=wantsDemo?'demo':scene;
   if(lastScene!==sceneKey){
     stopThemeDemo();
     for(const id of ['settingsDlg','editorDlg','setupDlg','appRoundIntro'])if($(id).open)$(id).close();
     lastScene=sceneKey;document.body.dataset.themeShot=scene;
     if(wantsDemo)startThemeDemo();
     else if(scene==='settings')$('appSettings').click();
     else if(scene==='editor')$('appEditor').click();
     else if(scene==='setup')appSetup(false,'normal');
     else if(scene==='game')showThemeStillWheel();
     else appGo(scene,false);
   }
   refreshHomeSeason();
   themeDecorSchedule();
 });
}
