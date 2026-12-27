import type { FastifyInstance } from 'fastify';
import { randomBytes } from 'node:crypto';
import { z } from 'zod';
import { COURSES } from '@naidioma/shared';
import { prisma } from '../lib/prisma.js';
import { requireUser } from './auth.js';

import { calendar } from '../services/study.js';
const goal = (minutes: number) => Math.min(3, Math.max(1, Math.ceil(minutes / 5)));
const actions = z.discriminatedUnion('action', [
  z.object({ action: z.literal('chest'), key: z.string().max(120) }),
  z.object({ action: z.literal('daily') }),
  z.object({ action: z.literal('league'), enabled: z.boolean() }),
  z.object({ action: z.literal('invite') }),
  z.object({ action: z.literal('leave') }),
  z.object({
    action: z.literal('join'),
    code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-F0-9]{12}$/),
  }),
]);

export async function registerJourney(app: FastifyInstance) {
  app.get('/api/journey', async (req, reply) => {
    const user = await requireUser(req);
    if (!user) return reply.code(401).send({ error: 'Entre na conta.' });
    const userId = user.id;
    const { day } = calendar(new Date(), user.timezone || undefined);
    const { week } = calendar();
    const [stamps, rewards, mastered, league, duel] = await Promise.all([
      prisma.studyStamp.count({ where: { userId, day } }),
      prisma.reward.findMany({ where: { userId }, select: { key: true } }),
      prisma.lessonProgress.count({ where: { userId, bestAccuracy: { gte: 70 } } }),
      user.leagueAlias
        ? prisma.studyStamp.groupBy({
            by: ['userId'],
            where: { week, user: { leagueAlias: { not: null } } },
            _count: { _all: true },
          })
        : [],
      prisma.studyDuel.findFirst({ where: { week, OR: [{ hostId: userId }, { guestId: userId }] } }),
    ]);
    league.sort((a, b) => b._count._all - a._count._all);
    const ranking = league.slice(0, 10);
    const names = await prisma.user.findMany({
      where: { id: { in: ranking.map((r) => r.userId) } },
      select: { id: true, leagueAlias: true },
    });
    const score = await prisma.studyStamp.count({ where: { userId, week } });
    const rival = duel?.hostId === userId ? duel.guestId : duel?.hostId;
    reply.header('Cache-Control', 'private, no-store');
    return {
      returning:
        !!user.lastStudyDate && Date.parse(day) - Date.parse(user.lastStudyDate) >= 3 * 86400000,
      day,
      week,
      score,
      stamps,
      goal: goal(user.dailyGoalMinutes),
      mastered,
      shield: user.streakShield,
      alias: user.leagueAlias,
      xp: user.xpTotal,
      opened: rewards.map((r) => r.key),
      rank: score && user.leagueAlias ? 1 + league.filter((r) => r._count._all > score).length : null,
      ranking: ranking.map((r) => ({
        name: names.find((n) => n.id === r.userId)?.leagueAlias,
        me: r.userId === userId,
        rank: ranking.findIndex((n) => n._count._all === r._count._all) + 1,
        score: r._count._all,
      })),
      duel: duel
        ? {
            code: !rival ? duel.code : null,
            other: rival ? await prisma.studyStamp.count({ where: { userId: rival, week } }) : null,
          }
        : null,
    };
  });

  app.post(
    '/api/journey',
    { config: { rateLimit: { max: 30, timeWindow: '1 minute' } } },
    async (req, reply) => {
      const user = await requireUser(req);
      if (!user) return reply.code(401).send({ error: 'Entre na conta.' });
      const parsed = actions.safeParse(req.body);
      if (!parsed.success) return reply.code(400).send({ error: 'Confira o código ou a ação.' });
      const input = parsed.data;
      const userId = user.id;
      const { day } = calendar(new Date(), user.timezone || undefined);
      const { week } = calendar();
      const participant = { week, OR: [{ hostId: userId }, { guestId: userId }] };
      if (input.action === 'league') {
        const leagueAlias = input.enabled
          ? user.leagueAlias || 'Tucano ' + randomBytes(4).toString('hex').toUpperCase()
          : null;
        await prisma.user.update({ where: { id: userId }, data: { leagueAlias } });
      } else if (input.action === 'leave') {
        await prisma.studyDuel.deleteMany({ where: participant });
      } else if (input.action === 'join' || input.action === 'invite') {
        const ok = await prisma.$transaction(async (tx) => {
          if (await tx.studyDuel.findFirst({ where: participant })) return false;
          if (input.action === 'invite') {
            await tx.studyDuel.create({
              data: { hostId: userId, week, code: randomBytes(6).toString('hex').toUpperCase() },
            });
            return true;
          }
          const result = await tx.studyDuel.updateMany({
            where: { code: input.code, week, guestId: null, hostId: { not: userId } },
            data: { guestId: userId },
          });
          return result.count === 1;
        });
        if (!ok) return reply.code(409).send({ error: 'Convite indisponível ou desafio já ativo.' });
      } else {
        const daily = input.action === 'daily';
        const key = daily ? 'daily:' + day : input.key;
        if (daily) {
          if ((await prisma.studyStamp.count({ where: { userId, day } })) < goal(user.dailyGoalMinutes))
            return reply.code(403).send({ error: 'Complete sua missão primeiro.' });
        } else {
          const unit = Object.values(COURSES)
            .flatMap((c) => c.units)
            .find((u) => u.id + '-chest-1' === key);
          const first = unit?.lessons[0];
          if (
            !first ||
            unit!.lessons.length < 2 ||
            !(await prisma.lessonProgress.findUnique({
              where: { userId_lessonId: { userId, lessonId: first.id }, bestAccuracy: { gte: 70 } },
            }))
          )
            return reply.code(403).send({ error: 'Conclua a primeira lição da etapa.' });
        }
        const claimed = await prisma.$transaction(async (tx) => {
          const result =
            await tx.$executeRaw`INSERT OR IGNORE INTO "Reward" ("userId", "key") VALUES (${userId}, ${key})`;
          if (result)
            await tx.user.update({
              where: { id: userId },
              data: {
                xpTotal: { increment: daily ? 15 : 25 },
                ...(daily ? { streakShield: true } : {}),
              },
            });
          return Boolean(result);
        });
        return { claimed };
      }
      return { ok: true };
    },
  );
}
