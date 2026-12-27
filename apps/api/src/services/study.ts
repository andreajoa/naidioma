const DAY = 86400000;
export function calendar(now = new Date(), zone = 'America/Sao_Paulo') {
  let day: string;
  try {
    day = new Intl.DateTimeFormat('sv-SE', { timeZone: zone }).format(now);
  } catch {
    return calendar(now);
  }
  const midnight = Date.parse(day + 'T00:00:00Z');
  const back = (n: number) => new Date(midnight - n * DAY).toISOString().slice(0, 10);
  return {
    day,
    yesterday: back(1),
    prior: back(2),
    week: back((new Date(midnight).getUTCDay() + 6) % 7),
  };
}

export function advance(
  last: string | null,
  count: number,
  shield: boolean,
  date: ReturnType<typeof calendar>,
) {
  if (last === date.day) return { streakDays: count, streakShield: shield };
  const protectedDay = shield && last === date.prior && count > 0;
  return {
    streakDays: last === date.yesterday || protectedDay ? count + 1 : 1,
    streakShield: shield && !protectedDay,
  };
}

export function reminder(days: number | null, lessons: number, interrupted: boolean, streak: number) {
  if (days !== null && days >= 3)
    return 'Que tal voltar com uma revisão curta? Seu progresso continua salvo.';
  if (interrupted) return 'Ficou uma lição pelo caminho. Tente de novo no seu ritmo.';
  if (!lessons) return 'Sua primeira lição está pronta. Comece com uma palavra.';
  if (lessons === 1) return 'Você já completou a primeira lição! Vamos praticar mais um pouco?';
  if (days === 1 && streak > 1)
    return 'Você está há ' + streak + ' dias em sequência. Uma lição hoje mantém o ritmo.';
  return 'Escolha uma lição para praticar hoje.';
}
