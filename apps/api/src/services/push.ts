import { reminder } from './study.js';
import { generateVAPIDKeys, sendNotification, setVapidDetails } from 'web-push';
import { LANGUAGES, type LanguageCode } from '@naidioma/shared';
import { config } from '../lib/config.js';
import { prisma } from '../lib/prisma.js';
import { scheduleCloudSync } from './cloud-sync.js';

const VAPID_CONFIG_KEY = 'naidioma_vapid_keys_v1';

interface VapidKeys {
  publicKey: string;
  privateKey: string;
}

let cachedVapid: VapidKeys | null = null;

export async function getOrCreateVapidKeys(): Promise<VapidKeys> {
  if (cachedVapid) return cachedVapid;

  const envPub = (process.env.VAPID_PUBLIC_KEY ?? '').trim();
  const envPriv = (process.env.VAPID_PRIVATE_KEY ?? '').trim();
  if (envPub && envPriv) {
    cachedVapid = { publicKey: envPub, privateKey: envPriv };
    applyVapidDetails(cachedVapid);
    return cachedVapid;
  }

  const saved = await prisma.runtimeConfig.findUnique({ where: { key: VAPID_CONFIG_KEY } });
  if (saved) {
    try {
      const parsed = JSON.parse(saved.valueJson) as VapidKeys;
      if (parsed.publicKey && parsed.privateKey) {
        cachedVapid = parsed;
        applyVapidDetails(cachedVapid);
        return cachedVapid;
      }
    } catch {
      // regenerate below if corrupted
    }
  }

  const generated = generateVAPIDKeys();
  cachedVapid = { publicKey: generated.publicKey, privateKey: generated.privateKey };
  await prisma.runtimeConfig.upsert({
    where: { key: VAPID_CONFIG_KEY },
    create: { key: VAPID_CONFIG_KEY, valueJson: JSON.stringify(cachedVapid) },
    update: { valueJson: JSON.stringify(cachedVapid) },
  });
  scheduleCloudSync();
  applyVapidDetails(cachedVapid);
  return cachedVapid;
}

function applyVapidDetails(keys: VapidKeys) {
  const contactEmail = config.emailFrom.match(/<([^>]+)>/)?.[1] ?? 'contato@naidioma.com.br';
  setVapidDetails(`mailto:${contactEmail}`, keys.publicKey, keys.privateKey);
}

function getLocalDateAndHour(now: Date, timezoneOffsetHours: number): { dateKey: string; hour: number } {
  const shifted = new Date(now.getTime() + timezoneOffsetHours * 3600 * 1000);
  const year = shifted.getUTCFullYear();
  const month = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const day = String(shifted.getUTCDate()).padStart(2, '0');
  return {
    dateKey: `${year}-${month}-${day}`,
    hour: shifted.getUTCHours(),
  };
}

export async function sendPushNotificationToSubscription(
  sub: { id: string; endpoint: string; p256dh: string; auth: string },
  payload: { title: string; body: string; url?: string; tag?: string },
): Promise<{ sent: boolean; expired?: boolean; error?: string }> {
  await getOrCreateVapidKeys();
  try {
    await sendNotification(
      {
        endpoint: sub.endpoint,
        keys: { p256dh: sub.p256dh, auth: sub.auth },
      },
      JSON.stringify({
        title: payload.title,
        body: payload.body,
        url: payload.url ?? '/',
        tag: payload.tag ?? 'naidioma-daily-reminder',
      }),
      { TTL: 60 * 60 * 6 },
    );
    return { sent: true };
  } catch (err) {
    const statusCode = (err as { statusCode?: number }).statusCode;
    if (statusCode === 404 || statusCode === 410) {
      await prisma.pushSubscription.delete({ where: { id: sub.id } }).catch(() => {});
      return { sent: false, expired: true };
    }
    return { sent: false, error: err instanceof Error ? err.message : 'Push send error' };
  }
}

export async function sendDailyStudyReminders(): Promise<{
  checked: number;
  sent: number;
  skippedAlreadyStudied: number;
  expiredCleaned: number;
}> {
  await getOrCreateVapidKeys();
  const subs = await prisma.pushSubscription.findMany({
    where: { active: true },
    include: {
      user: {
        select: {
          _count: {select:{lessonProgress:true}},
          analyticsEvents:{where:{eventType:{in:['lesson_started','lesson_abandoned','lesson_completed','exam_passed','exam_failed']}},
            orderBy:{createdAt:'desc'},take:1,select:{eventType:true}},
          activeLanguage: true,
          streakDays: true,
          lastStudyDate: true,
        },
      },
    },
  });

  const now = new Date();
  let sent = 0;
  let skippedAlreadyStudied = 0;
  let expiredCleaned = 0;

  for (let i = 0; i < subs.length; i++) {
    const sub = subs[i]!;
    const { dateKey, hour } = getLocalDateAndHour(now, sub.timezoneOffset);

    if (sub.user.lastStudyDate === dateKey) {
      skippedAlreadyStudied++;
      continue;
    }
    if (sub.lastSentDate === dateKey) continue;
    if (hour !== sub.reminderHour) continue;
    // Claim once across devices and concurrent cron calls.
    const reserved=await prisma.pushSubscription.updateMany({
      where:{userId:sub.userId,active:true,OR:[{lastSentDate:null},{lastSentDate:{lt:dateKey}}]},
      data:{lastSentDate:dateKey},
    });
    if (!reserved.count) continue;

    const langCode = (sub.user.activeLanguage as LanguageCode) || 'ko';
    const langName = LANGUAGES[langCode]?.namePt.split(' ')[0] ?? 'Idiomas';
    const days=sub.user.lastStudyDate ? (Date.parse(dateKey)-Date.parse(sub.user.lastStudyDate))/86400000 : null;
    const interrupted=['lesson_started','lesson_abandoned'].includes(sub.user.analyticsEvents[0]?.eventType??'');
    const msg={title:'NAidioma · '+langName,body:reminder(days,sub.user._count.lessonProgress,interrupted,sub.user.streakDays)};

    const result = await sendPushNotificationToSubscription(sub, {
      ...msg,
      url: '/',
      tag: `naidioma-daily-${dateKey}`,
    });

    if (result.sent) {
      sent++;
    } else if (result.expired) {
      expiredCleaned++;
    }
  }

  if (sent > 0 || expiredCleaned > 0) {
    scheduleCloudSync();
  }

  return { checked: subs.length, sent, skippedAlreadyStudied, expiredCleaned };
}
