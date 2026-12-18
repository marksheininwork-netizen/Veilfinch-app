from pathlib import Path
import json
files={f.name:f.read_text() for f in Path('.').iterdir() if f.suffix in ['.css','.js','.html'] and f.name!='worker.js'}
Path('worker.js').write_text('const files='+json.dumps(files)+';\n'+Path('router.mjs').read_text())
