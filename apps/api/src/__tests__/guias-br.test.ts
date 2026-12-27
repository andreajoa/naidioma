import { expect, it } from 'vitest';
import { recuperar, contextoTutor, guias } from '../services/guias-br.js';

it('encontra cada guia pela pergunta e prioriza as fichas para impressão', () => {
  for (const g of guias) expect(recuperar(g.pergunta)[0]?.slug).toBe(g.slug);
  const fichas = recuperar('exercícios de inglês para iniciantes pdf');
  expect(fichas).toHaveLength(3);
  for(const g of fichas) expect(g.exercicios).toHaveLength(5);
});

it.each([
  ['in on at exercícios com gabarito', 'guias/in-on-at-tempo'],
  ['in on at', 'guias/in-on-at-tempo'],
  ['como usar do e does em perguntas', 'guias/do-e-does-em-perguntas'],
  ['to be', 'guias/verbo-to-be-exercicios-com-gabarito'],
  ['como falar as horas em ingles', 'guias/como-falar-as-horas-em-ingles'],
  ['ingles sozinho do zero', 'guias/ingles-do-zero-gratis'],
  ['como treinar conversação com IA', 'chamada-ao-vivo-ia'],
  ['hangul coreano', 'guias/coreano-do-zero-hangul'],
  ['bagagem aeroporto', 'guias/ingles-para-viagem-aeroporto'],
  ['entrevista em ingles', 'guias/entrevista-de-emprego-em-ingles'],
  ['pinyin', 'guias/mandarim-tons-pinyin'],
  ['hiragana e katakana', 'guias/japones-hiragana-katakana'],
  ['falsos cognatos', 'guias/espanhol-falsos-cognatos'],
])('recupera a fonte para %s', (q, slug) => {
  expect(recuperar(q)[0]?.slug).toBe(slug);
});

it('uses only relevant, authored context in the target language', () => {
  expect(recuperar('previsão do tempo em recife')).toEqual([]);
  expect(contextoTutor('hiragana', 'en')).toBe('');
  const context = contextoTutor('hiragana xyz123', 'ja');
  expect(context).toContain('あお');
  expect(context).not.toContain('xyz123');
  expect(new Set(guias.map(g => g.slug)).size).toBe(guias.length);
});
