from pathlib import Path
import base64

root=Path(__file__).resolve().parent
app=(root.parent/'dist/index.html').read_bytes()
src=(root/'theme-studio.html').read_text(encoding='utf-8')
inputs={
    '/* __CHRISTMAS_PNG__ */':(root/'theme-christmas-png.js').read_text(encoding='utf-8'),
    '/* __STUDIO_CORE__ */':(root/'theme-studio-core.js').read_text(encoding='utf-8'),
    '/* __LIVE_CONTROLS__ */':(root/'theme-live-controls.js').read_text(encoding='utf-8'),
    '__REAL_APP_BASE64__':base64.b64encode(app).decode('ascii'),
}
for key,value in inputs.items():
    assert src.count(key)==1, key
    src=src.replace(key,value)
(root.parent/'dist/editor-temas.html').write_text(src,encoding='utf-8')
