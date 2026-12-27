import type { FastifyInstance } from 'fastify';
import { LANGUAGES } from '@naidioma/shared';
import { config } from '../lib/config.js';
import { guias, recuperar, type Guia } from '../services/guias-br.js';
import { trackSeoPageVisit } from './telemetry.js';

const origin = config.appPublicUrl.replace(/\/+$/, '');
const path = (g: Guia) => '/' + g.slug + '/';
const url = (g: Guia) => origin + path(g);
const escape = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const link = (g: Guia) => `<a href="${path(g)}">${escape(g.titulo)}</a>`;
const docs = guias.map(g => ({
  ...g, url: url(g), lang: 'pt-BR', country: 'BR',
}));
const caderno = '<p><a href="/ingles-iniciante.pdf" download>Baixar PDF com 20 exercícios e gabarito</a></p>';
const css = `
*{box-sizing:border-box}body{margin:0;background:#fffbf5;color:#322937;font:1.08rem/1.65 system-ui,sans-serif}
main,header,footer{margin:auto;width:min(740px,90%)}header,footer{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:20px 0}
header{border-bottom:1px solid #e6d7c6}header a:first-child{font-size:1.45rem;font-weight:900;letter-spacing:-1px;text-decoration:none}
a{color:#92224a;font-weight:650;text-underline-offset:4px}h1,h2{line-height:1.16;text-wrap:balance;letter-spacing:-.035em}
h1{font-size:clamp(2rem,5vw,3rem);margin:.4em 0}h2{margin-top:1.55em;font-size:1.4rem}
small{display:block;color:#146278;font-weight:750;margin-top:28px}p{margin:.7em 0 1em}
aside{padding:16px 22px;background:#e7f5f5;border-radius:18px;margin:24px 0}aside h2{margin:0}
.cta,button{background:#a52250;color:white;border:none;border-bottom:4px solid #751438;border-radius:15px;display:inline-block;text-decoration:none;font:inherit;font-weight:750;padding:12px 20px;cursor:pointer}
form{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0}input{min-width:0;flex:1 1 220px;font:inherit;padding:11px;border-radius:12px;border:1px solid #987b85}
details summary{cursor:pointer;color:#92224a;font-weight:700;padding:10px 0}details p{margin:0}ol li{border-bottom:1px solid #e6d7c6;padding:8px 0}li{margin:10px 0}footer{border-top:1px solid #e6d7c6;font-size:.88rem;margin-top:40px}
`;

function render(g?: Guia, consulta?: string) {
  const canonical = g ? url(g) : origin + '/guias/';
  const titulo = (g?.titulo ?? 'Guias de idiomas para brasileiros') + ' | NAidioma';
  const resumo = g?.resposta ?? 'Escolha um dos oito idiomas e pratique com situações de viagem, trabalho e rotina. Guias gratuitos com explicações em português do Brasil.';
  const schema = {
    '@context':'https://schema.org', '@type':g ? 'Article' : 'CollectionPage',
    url:canonical, inLanguage:'pt-BR', name:titulo, description:resumo,
    audience:{'@type':'Audience',geographicArea:{'@type':'Country',name:'Brasil'}},
    ...(g ? {headline:g.pergunta, articleBody:[g.resposta,g.exemplo,g.pratica,g.duvida,g.dica].join(' '),
      author:{'@type':'Organization',name:'NAidioma',url:origin + '/'} }
      : {hasPart:docs.map(d => ({'@type':'Article',name:d.titulo,url:d.url}))}),
  };
  const hits = consulta ? recuperar(consulta) : [];
  const relacionados = g ? guias.filter(item => item !== g)
    .sort((a,b) => Number(b.idioma === g.idioma) - Number(a.idioma === g.idioma)).slice(0,3) : guias;
  const idioma = g && LANGUAGES[g.idioma].namePt;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(titulo)}</title><meta name="description" content="${escape(resumo)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="pt-BR" href="${canonical}">
<meta property="og:locale" content="pt_BR"><meta property="og:title" content="${escape(titulo)}">
<meta property="og:type" content="${g ? 'article' : 'website'}"><meta property="og:url" content="${canonical}">
<meta property="og:description" content="${escape(resumo)}"><meta property="og:image" content="${origin}/og-naidioma.png">
<link rel="icon" href="/icon.svg"><style>${css}</style>
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script></head>
<body><header><a href="/">NAidioma</a><a href="/guias/">Todos os guias</a></header><main>
<small>Brasil · ${idioma ?? '8 idiomas'}</small>
<h1>${escape(g?.pergunta ?? 'O que você quer aprender hoje?')}</h1><p>${escape(resumo)}</p>
${g ? `<aside><h2>Na prática</h2><p>${escape(g.exemplo)}</p></aside>
<h2>Experimente agora</h2><p>${escape(g.pratica)}</p>
${g.exercicios ? '<ol>'+g.exercicios.map(([q,a,why],i)=>'<li>'+escape(q)+'<details><summary>Conferir resposta '+(i+1)+'</summary><p><strong>'+escape(a)+'</strong> · '+escape(why)+'</p></details></li>').join('')+'</ol>'+caderno : ''}
<a class="cta" href="/?idioma=${g.idioma}&amp;utm_source=guias_br&amp;utm_campaign=${g.slug.split('/').pop()}">Estudar ${escape(idioma!)} grátis →</a>
<p>Crie sua conta para salvar o progresso.</p>
<h2>${escape(g.duvida)}</h2><p>${escape(g.dica)}</p>` :
`<h2>Inglês para iniciantes</h2><p>Pratique o verbo to be, perguntas com do e does, preposições e horas. O gabarito comentado fica na última página.</p>${caderno}
<form action="/guias/" method="get"><input type="search" name="q" maxlength="140" required aria-label="Buscar nos guias" placeholder="Ex. inglês para viagem" value="${escape(consulta ?? '')}"><button>Buscar</button></form>
${consulta ? hits.length ? hits.map(h => `<aside><h2>${escape(h.pergunta)}</h2><p>${escape(h.resposta)}</p>${link(h)}</aside>`).join('') : '<p>Nenhum guia encontrado. Tente um idioma ou uma situação da lista.</p>' : ''}`}
<h2>${g ? 'Continue praticando' : 'Guias por assunto'}</h2>
<ul>${relacionados.map(r => '<li>'+link(r)+'</li>').join('')}</ul>
</main><footer>NAidioma · Núcleo Afetar<a href="/">Abrir o aplicativo</a></footer></body></html>`;
}

export async function registerSeoRoutes(app: FastifyInstance) {
  const paths = ['/', '/guias/', ...guias.map(path)];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => '<url><loc>'+escape(origin+p)+'</loc></url>').join('\n')}
</urlset>`;
  const robots = ['User-agent: *','Allow: /','Disallow: /api/','Disallow: /dashboard',
    '', 'Sitemap: ' + origin + '/sitemap.xml',''].join('\n');
  const llms = (full: boolean) => ['# NAidioma Brasil',
    '> Guias gratuitos de idiomas para brasileiros. Idioma editorial pt-BR.',
    '[Aplicativo]('+origin+'/)', '[Guias]('+origin+'/guias/)', '[Base pública JSON]('+origin+'/guias/base.json)',
    ...docs.map(d => ['## ['+d.pergunta+']('+d.url+')', d.resposta,
      ...(full ? [d.exemplo,d.pratica,d.duvida,d.dica,...(d.exercicios??[]).map(row=>row.join(' · '))] : [])].join('\n\n'))].join('\n\n');
  for (const [file, body] of Object.entries({
    'robots.txt':robots, 'sitemap.xml':sitemap, 'llms.txt':llms(false), 'llms-full.txt':llms(true),
  })) {
    app.get('/'+file, async (_,reply) => reply.type(file.endsWith('xml') ? 'application/xml' : 'text/plain')
      .header('Cache-Control','public, max-age=900').send(body));
  }
  app.get('/guias/base.json', async (_,reply) => reply.header('X-Robots-Tag','noindex').send(docs));
  app.get('/guias', async (_,reply) => reply.redirect('/guias/',301));
  app.get('/guias/', async (req,reply) => {
    const {q} = req.query as {q?: unknown};
    if (req.url.includes('?')) reply.header('X-Robots-Tag','noindex, follow');
    return reply.type('text/html').send(render(undefined, typeof q === 'string' ? q.trim().slice(0,140) : ''));
  });
  for (const code of ['us','ca','au','nz']) {
    for (const suffix of ['', '/']) app.get('/en-'+code+suffix, async (_,reply) => reply.redirect('/pt-br/',301));
  }
  for (const g of guias) {
    const html = render(g);
    app.get(path(g), async (req,reply) => {
      if (process.env.NODE_ENV !== 'test') void trackSeoPageVisit(req,g.slug);
      return reply.type('text/html').header('Cache-Control','public, max-age=900').send(html);
    });
    app.get('/'+g.slug, async (_,reply) => reply.redirect(path(g),301));
  }
}
