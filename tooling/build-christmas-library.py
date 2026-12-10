"""Rasterise the existing Ruletras Christmas artwork, without redrawing it."""
import argparse, base64, json, os, re, subprocess, tempfile
from pathlib import Path
from urllib.parse import unquote
from xml.etree import ElementTree as ET

ROOT=Path(__file__).resolve().parent
SOURCES={
 'christmas-hero-garland':('class','hero-festive-art','Guirnalda iluminada del banner'),
 'christmas-hero-tree':('class','hero-fir-tree','Árbol del banner'),
 'christmas-hero-snowman':('class','hero-snowman','Muñeco de nieve del banner'),
 'christmas-hero-hat':('class','hero-santa-hat','Gorro de Papá Noel del banner'),
 'christmas-hero-flakes':('class','hero-snowflakes','Copos del banner'),
 'christmas-hero-snow':('class','hero-snowbank','Nieve del borde del banner'),
 'christmas-corner':('class','season-corner--left','Rama de la esquina'),
 'christmas-studio-figures':('class','season-studio-figures','Árbol y muñeco del plató'),
 'christmas-studio-ground':('class','season-ground','Nieve del suelo'),
 'christmas-room-garland':('css','winter-garland','Guirnalda de los menús'),
 'christmas-wheel-forest':('css','winter-forest','Bosque detrás de la ruleta'),
 'christmas-host-sprig':('css','winter-host-sprig','Rama del presentador'),
 'christmas-wheel-sparks-left':('css','winter-controls-left','Destellos y copos izquierdos'),
 'christmas-wheel-sparks-right':('css','winter-controls-right','Destellos y copos derechos'),
}
def extract(html,kind,key):
 if kind=='css':
  match=re.search(r'--'+re.escape(key)+r':url\("data:image/svg\+xml,([^"]+)"\)',html)
  assert match,key
  source=unquote(match[1])
 else:
  source=next(s for s in re.findall(r'<svg\b[^>]*>.*?</svg>',html,re.S)
      if re.search(r'\bclass="[^"]*\b'+re.escape(key)+r'(?=\s|")',s.split('>',1)[0]))
 if not re.search(r'\bxmlns=',source.split('>',1)[0]):
  source=source.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"',1)
 if ' href="#' in source:
  source=source.replace('<svg','<svg xmlns:xlink="http://www.w3.org/1999/xlink"',1)
  source=source.replace(' href="#',' xlink:href="#')
 root=ET.fromstring(source)
 _,_,w,h=map(float,root.attrib['viewBox'].split())
 if 'width' not in root.attrib: source=source.replace('<svg',f'<svg width="{w:g}"',1)
 if 'height' not in root.attrib: source=source.replace('<svg',f'<svg height="{h:g}"',1)
 return source,w,h

def main():
 parser=argparse.ArgumentParser()
 parser.add_argument('--app',type=Path,default=ROOT.parent/'dist/index.html')
 parser.add_argument('--out',type=Path,default=ROOT/'theme-christmas-png.js')
 args=parser.parse_args()
 html=args.app.read_text(encoding='utf-8')
 assets={}
 with tempfile.TemporaryDirectory() as d:
  for key,(kind,ref,name) in SOURCES.items():
   source,w,h=extract(html,kind,ref)
   vector=Path(d)/f'{key}.svg';png=Path(d)/f'{key}.png'
   vector.write_text(source)
   target=720 if max(w,h)>340 else int(min(512,max(w,h)*2))
   dim='width' if w>=h else 'height'
   subprocess.run(['inkscape',str(vector),f'--export-filename={png}',f'--export-{dim}={target}','--export-background-opacity=0'],check=True,capture_output=True,env={**os.environ,'HOME':d})
   data=png.read_bytes()
   assert data[:8]==b'\x89PNG\r\n\x1a\n'
   assets[key]={'name':name,'data':base64.b64encode(data).decode('ascii')}
 code='/* Generated directly from the original Christmas layers in Ruletras. */\nconst ruletrasChristmasPng=Object.freeze('+json.dumps(assets,ensure_ascii=False,separators=(',',':'))+');\n'
 args.out.write_text(code,encoding='utf-8')

if __name__=='__main__':main()
