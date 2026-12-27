"""Run after pnpm build with Python 3.10+, Playwright and local Chrome.
Uses only a disposable loopback server and SQLite database. No production URL.
"""
import json
import os
from pathlib import Path
import socket
import sqlite3
import subprocess
import tempfile
import time
from urllib.request import urlopen

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
CASES = [(360, 710, 'wrong_answer'), (390, 844, 'save_rejected'), (1440, 800, 'happy_path')]


def check(value, label):
    if not value:
        raise AssertionError(label)


def above_fold(locator):
    locator.wait_for()
    return locator.evaluate("""el => {
        const r = el.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth &&
          el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }""")


def evaluate(browser, url, db, width, height, case):
    page = browser.new_page(viewport={'width': width, 'height': height},
                            is_mobile=width < 500, has_touch=width < 500,
                            service_workers='block', reduced_motion='reduce')
    page.set_default_timeout(12000)
    errors = []
    page.on('response', lambda r: print('HTTP', r.status, r.url.split('?')[0], flush=True) if r.status >= 400 else None)
    page.on('pageerror', lambda error: errors.append(error.name))
    page.goto(url)
    def label(text):
        return page.get_by_text(text, exact=True).first

    def answer(text):
        label(text).click()
        label('VERIFICAR').click()
        label('CONTINUAR 🐾').click()

    email = f'{case}@example.invalid'
    start = label('COMEÇAR 100% GRÁTIS')
    start.wait_for()
    page.evaluate('document.fonts.ready')
    check(above_fold(start), 'primary action hidden')
    start.click()
    label('Inglês').click()
    label('CONTINUAR COM INGLÊS').click()
    page.locator('input[type=text]').first.fill('Teste')
    page.locator('input[type=email]').fill(email)
    page.locator('input[type=password]').fill('local-test-only')
    page.locator('input[type=checkbox]').uncheck()
    t0 = time.monotonic()
    page.locator('button[type=submit]').click()
    check(above_fold(label('Cat')), 'first question hidden after signup')
    elapsed = round(time.monotonic() - t0, 2)
    if case == 'wrong_answer':
        label('Dog').click()
        label('VERIFICAR').click()
        label('Tentar esta pergunta de novo').click()
        label('Dog').wait_for(state='hidden')
    answer('Cat')
    answer('Water')
    label('Water,').click()
    label('please!').click()
    label('VERIFICAR').click()
    finish = page.get_by_text('VER MINHA VITÓRIA').first
    next_lesson = page.get_by_text('Começar a próxima lição').first
    if case == 'save_rejected':
        page.route('**/api/lessons/*/complete', lambda route: route.fulfill(
            status=503, json={'error': 'temporary failure'}), times=1)
        finish.click()
        page.get_by_text('Não foi possível salvar.').first.wait_for()
        check(not next_lesson.count(), 'false success on HTTP error')
    finish.click()
    next_lesson.click()
    label('Como se diz maçã?').wait_for()
    page.get_by_label('Sair da atividade').first.click()
    resume = page.get_by_text('Continuar aprendendo').first
    check(above_fold(resume), 'resume hidden on map')
    label('Missão de hoje').wait_for()
    label('1/2').wait_for()
    page.get_by_text('Conquistas, liga e desafio entre amigos').first.click()
    label('Participar da liga').click()
    label('Sair da liga').wait_for()
    label('Criar convite').click()
    label('Encerrar desafio para os dois').click()
    label('Criar convite').wait_for()
    check(page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'journey overflow')
    page.get_by_label('Baú de tesouro').first.click()
    page.get_by_text('+25 XP!', exact=False).first.wait_for()
    page.reload()
    label('Missão de hoje').wait_for()
    page.get_by_text('Conquistas, liga e desafio entre amigos').first.click()
    label('Sair da liga').wait_for()
    check(db.execute('SELECT count(*) FROM Reward WHERE userId=(SELECT id FROM User WHERE email=?)',(email,)).fetchone()[0]==1, 'chest reward missing')
    resume.click()
    label('Como se diz maçã?').wait_for()
    uid = db.execute('SELECT id FROM User WHERE email=?', (email,)).fetchone()[0]
    rows = db.execute('SELECT lessonId, bestAccuracy, completedCount FROM LessonProgress WHERE userId=?',
                      (uid,)).fetchall()
    check(rows == [('en-u1-l0', 100, 1)], 'incomplete or duplicated progress')
    events = dict(db.execute('SELECT eventType, count(*) FROM AnalyticsEvent WHERE userId=? GROUP BY eventType',
                             (uid,)).fetchall())
    check(events.get('exercise_answered') == 3 + int(case == 'wrong_answer'), 'answer count')
    check(events.get('lesson_completed') == 1, 'completion event')
    check(not errors, f'uncaught browser errors {errors}')
    page.close()
    return dict(case=case, viewport=[width, height], signup_to_question_seconds=elapsed, passed=True)


def run_case(case):
    with tempfile.TemporaryDirectory() as folder, socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        port = sock.getsockname()[1]
        sock.close()
        url = f'http://127.0.0.1:{port}'
        db_path = Path(folder) / 'eval.db'
        env = {k: os.environ[k] for k in ('HOME', 'PATH', 'TMPDIR') if k in os.environ}
        env.update(NODE_ENV='test', HOST='127.0.0.1', PORT=str(port), SERVE_WEB_DIST='true',
                   DATABASE_URL=f'file:{db_path}', APP_PUBLIC_URL=url, CORS_ORIGINS=url,
                   DOTENV_CONFIG_PATH=os.devnull)
        subprocess.run(['pnpm', 'exec', 'prisma', 'db', 'push', '--skip-generate'],
                       cwd=ROOT / 'apps/api', env=env, check=True, stdout=subprocess.DEVNULL)
        server = subprocess.Popen(['node', ROOT / 'apps/api/dist/index.js'], env=env,
                                  cwd=folder, stdout=subprocess.DEVNULL)
        try:
            for _ in range(100):
                check(server.poll() is None, 'API stopped')
                try:
                    with urlopen(url, timeout=1) as r:
                        if r.status == 200:
                            break
                except OSError:
                    time.sleep(.15)
            else:
                raise RuntimeError('local API did not become ready')
            with sync_playwright() as pw:
                db = sqlite3.connect(db_path)
                browser = pw.chromium.launch(channel='chrome')
                try:
                    print(json.dumps(evaluate(browser, url, db, *case)), flush=True)
                finally:
                    browser.close()
                    db.close()
        finally:
            server.terminate()
            server.wait(timeout=10)


if __name__ == '__main__':
    for case in CASES:
        run_case(case)
