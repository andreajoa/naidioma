import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { PetSprite, type PetProfile } from './PetBuddy';

export interface Journey {
  day: string;
  week: string;
  goal: number;
  stamps: number;
  score: number;
  mastered: number;
  shield: boolean;
  alias: string | null;
  rank: number | null;
  opened: string[];
  xp: number;
  ranking: { name: string; me: boolean; score: number; rank: number }[];
  duel: { code: string | null; other: number | null } | null;
  returning: boolean;
}

export function useJourney(onXp: (xp: number) => void) {
  const [data, setData] = useState<Journey>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function refresh() {
    const next = await api.journey();
    setData(next);
    onXp(next.xp);
    setError('');
  }
  useEffect(() => {
    function load() {
      void refresh().catch(() => setError('Conecte-se para atualizar as conquistas.'));
    }
    load();
    window.addEventListener('focus', load);
    const timer = setInterval(load, 300000);
    return () => {
      window.removeEventListener('focus', load);
      clearInterval(timer);
    };
  }, []);
  async function run(action: string, extra: Record<string, boolean | string> = {}) {
    if (busy) return false;
    setBusy(true);
    try {
      const result = await api.journeyAction({ action, ...extra });
      await refresh();
      return !!result.claimed;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Confira a conexão e tente de novo.');
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { data, error, busy, run, refresh };
}

export function JourneyPanel({ state, pet }: { state: ReturnType<typeof useJourney>; pet: PetProfile }) {
  const { data: j, busy, run, error } = state;
  const [code, setCode] = useState('');
  if (!j && !error) return null;
  const claimed = j?.opened.includes('daily:' + j.day);
  const stage = !j || j.mastered < 3 ? 0 : j.mastered < 10 ? 1 : 2;
  return (
    <section className="duo-card p-4 space-y-3 text-sm font-bold text-[var(--na-ink)]">
      {error && (
        <div role="alert">
          {error}{' '}
          <button className="underline" onClick={() => void state.refresh().catch(() => {})}>
            Atualizar
          </button>
        </div>
      )}
      {j && (
        <>
          {j.returning && <p>Que bom ter você de volta! Uma lição curta já conta para hoje.</p>}
          <div className="flex gap-3 items-center">
            <div className="relative shrink-0">
              <PetSprite
                species={pet.species}
                mood={j.stamps >= j.goal ? 'happy' : 'walking'}
                size={54 + stage * 6}
              />
              <span className="absolute -top-2 right-0 text-xl">{['🌱', '⭐', '👑'][stage]}</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <h3 className="font-display text-lg">Missão de hoje</h3>
                <span>
                  {j.stamps}/{j.goal}
                </span>
              </div>
              <div className="flex gap-1 my-2">
                {Array.from({ length: j.goal }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 h-2 rounded-full"
                    style={{ background: i < j.stamps ? 'var(--na-teal)' : 'var(--na-sand)' }}
                  />
                ))}
              </div>
              <p className="text-xs">
                Cada lição diferente com 70% ou mais vale um ponto. Nas provas, passe de nível.
              </p>
            </div>
          </div>
          {claimed ? (
            <p role="status">✓ Missão concluída · +15 XP</p>
          ) : j.stamps >= j.goal ? (
            <button className="duo-btn-wine w-full" disabled={busy} onClick={() => void run('daily')}>
              Receber 15 XP e proteção
            </button>
          ) : (
            <p className="text-xs">Prêmio de hoje · 15 XP e proteção de sequência</p>
          )}
          <details>
            <summary className="cursor-pointer py-2 text-[var(--na-burgundy)]">
              Conquistas, liga e desafio entre amigos
            </summary>
            <div className="space-y-3 pt-2">
              <p>
                {pet.name} · {['Aprendiz', 'Explorador', 'Mestre'][stage]} · {j.mastered} lições com 70%
                ou mais
              </p>
              <div className="flex flex-wrap gap-2">
                {[1, 3, 10, 25, 50, 100].map((n) => (
                  <span key={n} className="rounded-xl px-2 py-1 bg-[var(--na-sand)]">
                    {j.mastered >= n ? '🏅' : '🔒'} {n}
                  </span>
                ))}
              </div>
              <p>
                {j.shield ? '🛡️ Proteção ativa' : 'Proteção disponível na missão diária'} · Cobre um dia
                sem estudar. Limite de uma por vez.
              </p>
              <hr />
              <h4 className="font-display text-lg">Liga semanal · {j.score} pontos</h4>
              <p>
                De segunda a domingo, no horário de Brasília. Só aparecem o apelido automático e os
                pontos da semana.
              </p>
              {j.alias && (
                <>
                  <p>
                    Você · {j.alias} {j.rank && ' · ' + j.rank + 'º'}
                  </p>
                  {j.ranking.map((r, i) => (
                    <div key={i} className="flex justify-between">
                      <span>
                        {r.rank}º {r.me ? 'Você' : r.name}
                      </span>
                      <span>{r.score} pts</span>
                    </div>
                  ))}
                </>
              )}
              <button
                disabled={busy}
                className="duo-btn-white w-full"
                onClick={() => void run('league', { enabled: !j.alias })}
              >
                {j.alias ? 'Sair da liga' : 'Participar da liga'}
              </button>
              <hr />
              <h4 className="font-display text-lg">Desafie um amigo</h4>
              <p>Quem fizer mais pontos nesta semana ganha. O convite mostra apenas o placar.</p>
              {j.duel ? (
                <>
                  {j.duel.code ? (
                    <p>
                      Envie este código ao seu amigo{' '}
                      <strong className="select-all tracking-wider">{j.duel.code}</strong>
                    </p>
                  ) : (
                    <p>
                      Você {j.score} × {j.duel.other} Amigo
                    </p>
                  )}
                  <button disabled={busy} className="underline py-3" onClick={() => void run('leave')}>
                    Encerrar desafio para os dois
                  </button>
                </>
              ) : (
                <>
                  <button
                    disabled={busy}
                    className="duo-btn-white w-full"
                    onClick={() => void run('invite')}
                  >
                    Criar convite
                  </button>
                  <form
                    className="flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      void run('join', { code });
                    }}
                  >
                    <input
                      aria-label="Código do amigo"
                      className="rounded-xl border-2 p-2 min-w-0 flex-1"
                      value={code}
                      placeholder="Código do amigo"
                      maxLength={12}
                      onChange={(e) => setCode(e.target.value.trim().toUpperCase())}
                    />
                    <button className="duo-btn-wine" disabled={busy || code.length !== 12}>
                      Entrar
                    </button>
                  </form>
                </>
              )}
            </div>
          </details>
        </>
      )}
    </section>
  );
}
