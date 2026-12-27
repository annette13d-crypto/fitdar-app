// Tells a business about a booking request, and a customer about the answer.
//
// The database calls this whenever a booking changes (send_booking_push in migration 010), someone arrives or a month of
// coaching is confirmed or due (016), with the id of one waiting notification. The id cannot be guessed and works once,
// so a call from anyone else finds nothing.
// Uses the same Apple key as "notify": APNS_KEY and APNS_KEY_ID.

import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

const TEAM_ID = 'XLYSZ463S7';
const TOPIC = 'com.fitdar.app';
const APNS = 'https://api.push.apple.com/3/device/';

type Lang = 'he' | 'ar' | 'ru' | 'en';
type Push = {
  event: 'request' | 'remind' | 'approved' | 'declined' | 'expired' | 'cancelled' | 'withdrawn' | 'arrived' | 'month' | 'month_due';
  /** Which month of online coaching. */
  month: number | null;
  offer: 'free' | 'half' | null;
  /** One-on-one: 24 hours to answer instead of 30 minutes. */
  personal: boolean;
  /** The call before the first training with a coach. */
  intro: boolean;
  booking: string;
  side: 't' | 'p' | 's';
  service: string;
  business: string;
  customer: string;
  starts_at: string | null;
  expires_at: string;
  phones: { token: string; lang: Lang }[];
};

const LOCALE: Record<Lang, string> = { he: 'he-IL', ar: 'ar-u-nu-latn', ru: 'ru-RU', en: 'en-GB' };

const INTRO: Record<Lang, string> = { he: 'שיחת היכרות', ar: 'مكالمة تعارف', ru: 'Ознакомительный звонок', en: 'Intro call' };

/** Title and text. `n` is how many minutes are left to answer, `h` how many hours. */
function words(p: Push, lang: Lang, n: number): [string, string] {
  const when = p.starts_at
    ? new Date(p.starts_at).toLocaleString(LOCALE[lang], {
        timeZone: 'Asia/Jerusalem', weekday: 'long', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit',
      })
    : '';
  const what = [p.intro && INTRO[lang], p.service, when].filter(Boolean).join(' · ');
  const h = Math.max(1, Math.round(n / 60));
  const gift = (free: string, half: string) => (p.offer ? ` ${p.offer === 'free' ? free : half}.` : '');
  const texts: Record<Lang, Record<Push['event'], [string, string]>> = {
    he: {
      request: [`בקשת הזמנה: ${p.customer}`, p.personal ? `${what}. יש ${h} שעות לענות.` : `${what}. צריך לאשר תוך ${Math.min(n, 20)} דקות.`],
      remind: [`הבקשה עוד מחכה: ${p.customer}`, p.personal ? `${what}. שעות שנשארו לענות: ${h}. אחר כך היא מתבטלת.` : `${what}. נשארו ${n} דקות לאשר, ואז היא מתבטלת.`],
      approved: [`ההזמנה אושרה: ${p.business}`, what],
      declined: [`ההזמנה לא אושרה: ${p.business}`, `${what}. לא חויבתם.`],
      expired: [`לא התקבלה תשובה: ${p.business}`, `${what}. ההזמנה בוטלה ולא חויבתם.`],
      cancelled: [`ההזמנה בוטלה: ${p.customer}`, what],
      withdrawn: [`העסק ביטל את ההזמנה: ${p.business}`, `${what}. מגיע לכם החזר מלא.${gift('קיבלתם אימון חינם', 'קיבלתם 50% הנחה על אימון אחר')}`],
      arrived: [`ההגעה אושרה: ${p.business}`, `${what}. הקוד שלכם התקבל. לא הייתם שם? כתבו לנו מהאפליקציה.`],
      month: [`חודש ${p.month} אושר: ${p.business}`, `${p.service}. המאמן אישר את החודש.`],
      month_due: [`לאשר את חודש ${p.month}: ${p.customer}`, `${p.service}. התחיל חודש חדש. מאשרים בלחיצה בלוח הבקרה.`],
    },
    ar: {
      request: [`طلب حجز: ${p.customer}`, p.personal ? `${what}. الساعات المتاحة للرد: ${h}.` : `${what}. يجب الرد خلال ${Math.min(n, 20)} دقيقة.`],
      remind: [`الطلب ما زال ينتظر: ${p.customer}`, p.personal ? `${what}. الساعات المتبقية للرد: ${h}، وبعدها يُلغى الطلب.` : `${what}. الدقائق المتبقية للرد: ${n}، وبعدها يُلغى الطلب.`],
      approved: [`تم تأكيد الحجز: ${p.business}`, what],
      declined: [`لم يتم تأكيد الحجز: ${p.business}`, `${what}. لم يتم خصم أي مبلغ.`],
      expired: [`لم يصل رد: ${p.business}`, `${what}. أُلغي الحجز ولم يتم خصم أي مبلغ.`],
      cancelled: [`أُلغي الحجز: ${p.customer}`, what],
      withdrawn: [`ألغى المكان الحجز: ${p.business}`, `${what}. يحق لكم استرداد كامل المبلغ.${gift('حصلتم على تدريب مجاني', 'حصلتم على خصم 50% على تدريب آخر')}`],
      arrived: [`تم تأكيد الوصول: ${p.business}`, `${what}. تم استلام رمزكم. لم تكونوا هناك؟ اكتبوا لنا من التطبيق.`],
      month: [`تم تأكيد الشهر ${p.month}: ${p.business}`, `${p.service}. أكّد المدرب هذا الشهر.`],
      month_due: [`تأكيد الشهر ${p.month}: ${p.customer}`, `${p.service}. بدأ شهر جديد. أكّدوه بضغطة من لوحة التحكم.`],
    },
    ru: {
      request: [`Запрос на запись: ${p.customer}`, p.personal ? `${what}. Ответьте в течение ${h} ч.` : `${what}. Ответьте в течение ${Math.min(n, 20)} мин.`],
      remind: [`Запрос ещё ждёт: ${p.customer}`, `${what}. Осталось ${p.personal ? `${h} ч` : `${n} мин`}, затем он отменится.`],
      approved: [`Запись подтверждена: ${p.business}`, what],
      declined: [`Запись не подтверждена: ${p.business}`, `${what}. Деньги не списаны.`],
      expired: [`Ответа не было: ${p.business}`, `${what}. Запись отменена, деньги не списаны.`],
      cancelled: [`Запись отменена: ${p.customer}`, what],
      withdrawn: [`Заведение отменило запись: ${p.business}`, `${what}. Вам полагается полный возврат.${gift('Вам подарили бесплатную тренировку', 'Вам дали скидку 50% на другую тренировку')}`],
      arrived: [`Приход подтверждён: ${p.business}`, `${what}. Ваш код принят. Вас там не было? Напишите нам из приложения.`],
      month: [`Месяц ${p.month} подтверждён: ${p.business}`, `${p.service}. Тренер подтвердил этот месяц.`],
      month_due: [`Подтвердите месяц ${p.month}: ${p.customer}`, `${p.service}. Начался новый месяц. Подтвердите его в панели управления.`],
    },
    en: {
      request: [`Booking request: ${p.customer}`, `${what}. Please answer within ${p.personal ? `${h} hours` : `${Math.min(n, 20)} minutes`}.`],
      remind: [`Still waiting: ${p.customer}`, `${what}. ${p.personal ? `${h} hours` : `${n} minutes`} left to answer before it is cancelled.`],
      approved: [`Booking approved: ${p.business}`, what],
      declined: [`Booking not approved: ${p.business}`, `${what}. You weren't charged.`],
      expired: [`No answer: ${p.business}`, `${what}. The booking was cancelled and you weren't charged.`],
      cancelled: [`Booking cancelled: ${p.customer}`, what],
      withdrawn: [`The business cancelled: ${p.business}`, `${what}. You get a full refund.${gift('They gave you a free session', 'They gave you 50% off another session')}`],
      arrived: [`Arrival confirmed: ${p.business}`, `${what}. Your code was accepted. Weren't there? Write to us from the app.`],
      month: [`Month ${p.month} confirmed: ${p.business}`, `${p.service}. The coach confirmed this month.`],
      month_due: [`Confirm month ${p.month}: ${p.customer}`, `${p.service}. A new month has begun. Confirm it with one tap on your dashboard.`],
    },
  };
  return (texts[lang] ?? texts.he)[p.event];
}

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');

/** As in "notify". Apple wants the same pass reused, so a running copy keeps it for half an hour. */
let kept: { pass: string; at: number } | undefined;
async function applePass(): Promise<string | null> {
  if (kept && Date.now() - kept.at < 30 * 60_000) return kept.pass;
  const pem = Deno.env.get('APNS_KEY')?.replace(/-----[^-]+-----|\\n|\s/g, '');
  const kid = Deno.env.get('APNS_KEY_ID')?.trim();
  if (!pem || !kid) return null;
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const part = (value: unknown) => base64url(new TextEncoder().encode(JSON.stringify(value)));
  const text = `${part({ alg: 'ES256', kid })}.${part({ iss: TEAM_ID, iat: Math.floor(Date.now() / 1000) })}`;
  const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(text));
  kept = { pass: `${text}.${base64url(new Uint8Array(signature))}`, at: Date.now() };
  return kept.pass;
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return new Response(null, { status: 404 });
  const id = (await req.json().catch(() => null))?.id;
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/.test(id)) return new Response(null, { status: 400 });
  const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as Record<string, string>;
  const secret = keys.default ?? Object.values(keys)[0] ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const db = createClient(Deno.env.get('SUPABASE_URL')!, secret, { auth: { persistSession: false } });

  const { data, error } = await db.rpc('take_booking_push', { p_id: id });
  if (error) console.error('The notification could not be read', error);
  const push = data as Push | null;
  if (!push?.phones.length) return new Response(null, { status: 204 });
  const pass = await applePass().catch((problem) => {
    console.error('The Apple key could not be read', problem);
    return null;
  });
  if (!pass) return new Response(null, { status: 204 });

  const waiting = push.event === 'request' || push.event === 'remind';
  const until = new Date(push.expires_at).getTime();
  const left = Math.max(1, Math.round((until - Date.now()) / 60_000));
  const gone: string[] = [];
  await Promise.all(
    push.phones.map(async ({ token, lang }) => {
      const [title, body] = words(push, lang, left);
      try {
        const res = await fetch(APNS + token, {
          method: 'POST',
          headers: {
            authorization: `bearer ${pass}`,
            'apns-topic': TOPIC,
            'apns-push-type': 'alert',
            'apns-priority': '10',
            // A newer message about the same booking takes the place of the older one, and a request nobody can answer any more is not delivered.
            'apns-collapse-id': push.booking,
            ...(waiting ? { 'apns-expiration': String(Math.floor(until / 1000)) } : {}),
          },
          body: JSON.stringify({ aps: { alert: { title, body }, sound: 'default' }, booking: push.booking, side: push.side }),
        });
        if (res.ok) return void (await res.body?.cancel());
        const reason = (await res.json().catch(() => null))?.reason;
        if (res.status === 410 || reason === 'BadDeviceToken') gone.push(token);
        else console.error(`Apple refused a notification: ${res.status} ${reason}`);
      } catch (problem) {
        console.error('A notification was not sent', problem);
      }
    }),
  );
  if (gone.length) await db.from('push_devices').delete().in('token', gone);
  return new Response(null, { status: 204 });
});
