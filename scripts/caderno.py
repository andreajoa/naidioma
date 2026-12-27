"""Generate the public worksheet from the authored guides with Node 22 and Playwright."""
from html import escape
import json
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
source = "import {guias} from './apps/api/src/services/guias-br.ts'; console.log(JSON.stringify(guias.filter(g=>g.exercicios)))"
guides = json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',source], cwd=root))
assert len(guides)==4 and all(len(g['exercicios'])==5 for g in guides)
html = """<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Inglês para iniciantes · 20 exercícios com gabarito | NAidioma</title>
<style>
@page{size:A4;margin:0}*{box-sizing:border-box}
body{font:16px/1.4 Arial,sans-serif;color:#2e2430;margin:0}
section{height:296mm;padding:16mm 17mm 13mm;display:flex;flex-direction:column;break-after:page}
section:last-child{break-after:auto}header,footer{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:bold}
header{border-bottom:3px solid #9b204d;padding-bottom:9px;color:#9b204d}
header b{font-size:24px;letter-spacing:-1px}
h1{font-size:36px;letter-spacing:-1.6px;margin:18px 0 0}
h2{font-size:21px;letter-spacing:-.4px;margin:22px 0 6px}
h2 b{color:#047367;margin-right:10px}
p{margin:0 0 9px;color:#524b52}
.row{display:flex;align-items:baseline;gap:12px;padding:10px 0;border-bottom:1px solid #e1d8db}
.row b{color:#9b204d;min-width:24px;font-size:14px}
.row i{flex:1;border-bottom:1px solid #92848a}
footer{margin-top:auto;padding-top:14px;border-top:2px solid #137366;color:#12685e}
a{color:inherit}
.key .row{padding:5px 0;font-size:15px}
.key h2{margin:14px 0 0;font-size:18px}
.key strong{min-width:122px}
</style>"""
for page in range(3):
    key = page == 2
    title = ['Inglês para iniciantes', 'Datas e horários', 'Gabarito comentado'][page]
    html += f'<section class="{"key" if key else ""}"><header><b>NAidioma</b> INGLÊS   /   A1 &nbsp; · &nbsp; {page+1} DE 3</header><h1>{title}</h1>'
    if not key:
        html += '<p>Nome ______________________________________ &nbsp; Data ____ / ____ / ____</p>'
    for i,g in enumerate(guides):
        if not key and i//2 != page:
            continue
        topic = ['Am, is ou are?', 'Do ou does?', 'In, on ou at?', 'Que horas são?'][i]
        html += f'<h2><b>0{i+1}</b>{topic}</h2>'
        if not key:
            html += '<p>'+escape(g['pratica'])+'</p>'
        for n,(question,answer,why) in enumerate(g['exercicios'],i*5+1):
            content = ('<strong>'+escape(answer)+'</strong>'+escape(why)) if key else escape(question)+'<i></i>'
            html += f'<div class="row"><b>{n:02}</b>{content}</div>'
    html += '<footer><a href="https://naidioma.nexaclouds.online/guias/">naidioma.nexaclouds.online/guias/</a>'
    html += ('Continue praticando nos guias' if key else 'Confira as respostas na página 3')+'</footer></section>'
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    p = browser.new_page()
    p.set_content(html+'</html>')
    assert p.evaluate('Array.from(document.querySelectorAll("section")).every(s=>s.scrollHeight<=s.clientHeight)')
    p.pdf(path=str(root/'apps/app/public/ingles-iniciante.pdf'),prefer_css_page_size=True,print_background=True)
    browser.close()
