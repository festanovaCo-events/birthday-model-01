import { ACTIVE_THEME } from '../../themes/active-theme';
import {
  buildGoogleCalendarUrl,
  formatBannerDate,
  formatHourMinute,
  formatLongDate,
  formatModelDate,
  formatModelTime,
} from '../../utils/wedding-datetime';

const CELEBRANT_NAME = 'Katherina';
const CALENDAR_DETAILS = 'Te esperamos para celebrar este cumpleaños.';
const EVENT_DAY = '2027-03-26';
const PARTY_START = at('21:30:00');
const PARTY_END = '2027-03-27T05:00:00-05:00';
const CONFIRMATION_DEADLINE = '2027-03-12T23:59:59-05:00';

const VENUE_PLACE = 'Nombre del Salón';
const VENUE_ADDRESS = 'Calle 1234, Localidad';

/** Entrada: 'letter' abre una carta al hacer clic; 'heart' usa el loader del corazón. */
export type EntranceAnimation = 'heart' | 'letter';

function entranceAnimation(): EntranceAnimation {
  return 'letter';
}

function at(time: string): string {
  return `${EVENT_DAY}T${time}-05:00`;
}

function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function calendarUrl(title: string, startsAt: string, endsAt: string, location: string): string {
  return buildGoogleCalendarUrl({
    title: `Cumpleaños de ${CELEBRANT_NAME} (${title})`,
    startsAt,
    endsAt,
    location,
    details: CALENDAR_DETAILS,
  });
}

const DATE_PARTS = formatModelDate(PARTY_START);

export const WEDDING_INFO = {
  entrance: entranceAnimation(),

  couple: {
    husbandName: '',
    wifeName: CELEBRANT_NAME,
    fullName: CELEBRANT_NAME,
  },

  confirmation: {
    deadline: CONFIRMATION_DEADLINE,
    deadlineLabel: formatLongDate(CONFIRMATION_DEADLINE),
  },

  dates: {
    bannerDate: formatBannerDate(PARTY_START),
    countdownDate: PARTY_START,
    weekday: DATE_PARTS.dayOfWeek,
    month: DATE_PARTS.month,
    day: DATE_PARTS.day,
    year: DATE_PARTS.year,
    hoursLabel: `${formatHourMinute(PARTY_START)} a ${formatHourMinute(PARTY_END)}hs`,
  },

  quote: {
    text: 'Quiero celebrar mis 20 años con las personas que más quiero.',
  },

  events: {
    party: {
      time: formatModelTime(PARTY_START),
      place: VENUE_PLACE,
      address: VENUE_ADDRESS,
      mapsUrl: mapsUrl(`${VENUE_PLACE}, ${VENUE_ADDRESS}`),
      calendarUrl: calendarUrl('Fiesta', PARTY_START, PARTY_END, `${VENUE_PLACE}, ${VENUE_ADDRESS}`),
    },
  },

  music: {
    url: ACTIVE_THEME.assets.music,
    volume: 0.3,
    loop: true,
  },

  animations: ACTIVE_THEME.animations,

  sections: {
    gifts: {
      description:
        'Para mí lo más importante es tu presencia, pero si quieres hacerme un regalo, te dejo mis datos bancarios:',
      aliasLabel: 'ALIAS',
      alias: 'XXXXXX',
      holderLabel: 'Titular',
      holder: 'Nombre',
    },
    dressCode: {
      code: 'Formal - Elegante',
    },
  },
};
