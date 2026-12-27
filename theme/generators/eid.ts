/** Eid card generator: greetings in Arabic, Urdu and other languages above a line in script, with the Hijri year. */
import { backdrop, longDate, setWords, startCard, today, type Part } from './card-kit';
import { report } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  feast: string;
  tongue: string;
  hand: string;
  english: boolean;
  hijri: boolean;
  msg: string;
  sign: string;
  design: string;
  hue: string;
  shape: string;
};

const greetings: Record<string, Record<string, string>> = {
  fitr: {
    ar: 'عيد مبارك',
    ur: 'عید مبارک',
    tr: 'Bayramınız mübarek olsun',
    id: 'Selamat Idulfitri',
    ms: 'Selamat Hari Raya',
    en: 'Eid Mubarak',
  },
  adha: {
    ar: 'عيد أضحى مبارك',
    ur: 'عیدالاضحیٰ مبارک',
    tr: 'Kurban Bayramınız mübarek olsun',
    id: 'Selamat Iduladha',
    ms: 'Selamat Hari Raya Aidiladha',
    en: 'Eid al-Adha Mubarak',
  },
  ramadan: {
    ar: 'رمضان كريم',
    ur: 'رمضان مبارک',
    tr: 'Hayırlı Ramazanlar',
    id: 'Selamat berpuasa',
    ms: 'Selamat berpuasa',
    en: 'Ramadan Mubarak',
  },
};
/** Month and day in the Hijri calendar. */
const feasts: Record<string, [number, number, string]> = {
  fitr: [10, 1, 'Eid al-Fitr'],
  adha: [12, 10, 'Eid al-Adha'],
  ramadan: [9, 1, 'Ramadan'],
};
const found = new Map<string, { date: Date; year: string } | undefined>();
/** The next time a feast falls in the Umm al-Qura calendar that browsers carry. */
function next(feast: string) {
  if (!found.has(feast)) {
    const [month, day] = feasts[feast];
    const calendar = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
    const date = today();
    for (let i = 0; i < 360; i++, date.setDate(date.getDate() + 1)) {
      const part = Object.fromEntries(calendar.formatToParts(date).map(({ type, value }) => [type, value]));
      if (Number(part.month) !== month || Number(part.day) !== day) continue;
      found.set(feast, { date: new Date(date), year: part.year });
      break;
    }
  }
  return found.get(feast);
}

startCard<Settings>({
  ending: 'eid-card',
  fonts: (s) => [s.hand],
  paint(x, W, H, h, s) {
    const area = backdrop(x, s.design, W, H, h);
    const eastern = s.tongue === 'ar' || s.tongue === 'ur';
    const main: Part = {
      text: greetings[s.feast][s.tongue],
      as: eastern ? s.hand : 'pen',
      // Long greetings start smaller, which leaves the message readable.
      size: eastern ? 220 : greetings[s.feast][s.tongue].length > 18 ? 140 : 200,
      colour: h[3],
      lines: 3,
    };
    const year = next(s.feast)?.year;
    setWords(
      x,
      area,
      [
        main,
        ...(s.english && s.tongue !== 'en'
          ? [{ text: greetings[s.feast].en, as: 'pen', size: 110, colour: h[1], gap: 40, lines: 2 }]
          : []),
        ...(s.hijri && year ? [{ text: `${year} AH`, as: 'caps', size: 30, colour: h[2], gap: 34 }] : []),
        { text: s.text.trim() ? `Dear ${s.text.trim()},` : '', as: 'serif', size: 48, colour: h[2], gap: 48 },
        { text: s.msg, as: 'serif', size: 44, colour: h[2], gap: 26, lines: 6 },
        { text: s.sign, as: 'pen', size: 76, colour: h[1], gap: 44, lines: 2 },
      ],
      s.font,
    );
  },
  update(s) {
    const coming = next(s.feast);
    report(
      'feast',
      coming
        ? `<b>${feasts[s.feast][2]} ${coming.year}</b>Expected on ${longDate(coming.date)} by the Umm al-Qura calendar. The day where you live may differ with the moon sighting.`
        : `<b>${feasts[s.feast][2]}</b>`,
    );
  },
});
