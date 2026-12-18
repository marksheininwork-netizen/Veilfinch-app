from playwright.sync_api import sync_playwright
from pathlib import Path
import tempfile
root=Path(__file__).resolve().parent
with sync_playwright() as p,tempfile.TemporaryDirectory() as d:
 b=p.chromium.launch_persistent_context(d,channel='chromium',ignore_default_args=['--disable-extensions'],args=['--no-sandbox','--disable-extensions-except='+str(root),'--load-extension='+str(root)])
 t=b.new_page()
 t.goto((root/'index.html').as_uri())
 t.click('#sample')
 assert 'Email' in t.inner_text('p')
 t.click('#mask')
 assert '@' not in t.input_value('textarea')
 t.route('**/*',lambda r:r.fulfill(content_type='text/html',body='<input type=file onchange="document.title=this.files.length">'))
 t.goto('https://chatgpt.com/')
 answers=[]
 def handle(dialog):
  answers.append(dialog.message)
  dialog.dismiss() if len(answers)==1 else dialog.accept()
 t.on('dialog',handle)
 for expected in ['', '1']:
  t.set_input_files('input',{'name':'demo.png','mimeType':'image/png','buffer':b'test'})
  assert t.title()==expected,(answers,t.title())
 assert len(answers)==2
 print('PASS local redaction and simulated file cancel/allow')
 b.close()
