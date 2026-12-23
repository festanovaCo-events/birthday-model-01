import { ACTIVE_THEME } from '../themes/active-theme';
import {
  buildGoogleCalendarUrl,
  formatBannerDate,
  formatEventDateLabel,
  formatHourMinute,
  formatLongDate,
  formatModelDate,
  formatModelTime,
  instagramExploreUrl,
  toGoogleCalendarStamp,
} from '../utils/wedding-datetime';

const CELEBRANT_NAME = 'Katherina';
const HASHTAG = '#Katherina20';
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
  documentTitle: `Invitación de ${CELEBRANT_NAME}`,

  welcome: {
    kicker: 'Bienvenidos a mi cumpleaños',
    heartTitleLead: 'Bienvenidos a la invitación de',
    preparing: 'Preparando tu invitación',
    tapToOpen: 'Toca para abrir',
    musicNote: 'La música de fondo es parte de la experiencia',
    enterWithMusic: 'INGRESAR CON MÚSICA',
    enterWithoutMusic: 'INGRESAR SIN MÚSICA',
    openLabel: 'Abrir la invitación',
  },

  credits: {
    line: 'Desarrollado por AdCarryStudios 🚀',
  },

  couple: {
    husbandName: '',
    wifeName: CELEBRANT_NAME,
    fullName: CELEBRANT_NAME,
    hashtag: HASHTAG,
  },

  confirmation: {
    deadline: CONFIRMATION_DEADLINE,
    deadlineLabel: formatLongDate(CONFIRMATION_DEADLINE),
    question: '¿Asistes a mi cumpleaños?',
  },

  dates: {
    bannerDate: formatBannerDate(PARTY_START),
    weddingDate: PARTY_START,
    countdownDate: PARTY_START,
    partyDate: formatEventDateLabel(PARTY_START),
    weekday: DATE_PARTS.dayOfWeek,
    month: DATE_PARTS.month,
    day: DATE_PARTS.day,
    year: DATE_PARTS.year,
    hoursLabel: `${formatHourMinute(PARTY_START)} a ${formatHourMinute(PARTY_END)}hs`,
    partyDateTimeISO: toGoogleCalendarStamp(PARTY_START),
    partyEndDateTimeISO: toGoogleCalendarStamp(PARTY_END),
  },

  quote: {
    text: 'Quiero celebrar mis 20 años con las personas que más quiero.',
  },

  events: {
    party: {
      title: 'Fiesta',
      time: formatModelTime(PARTY_START),
      place: VENUE_PLACE,
      address: VENUE_ADDRESS,
      location: VENUE_ADDRESS,
      date: formatEventDateLabel(PARTY_START),
      startsAt: PARTY_START,
      endsAt: PARTY_END,
      mapsUrl: mapsUrl(`${VENUE_PLACE}, ${VENUE_ADDRESS}`),
      calendarUrl: calendarUrl('Fiesta', PARTY_START, PARTY_END, `${VENUE_PLACE}, ${VENUE_ADDRESS}`),
    },
  },

  music: {
    url: ACTIVE_THEME.assets.music,
    volume: 0.3,
    loop: true,
  },

  assets: {
    bannerImage: ACTIVE_THEME.assets.bannerImage,
    decoration: ACTIVE_THEME.assets.decoration,
  },

  animations: ACTIVE_THEME.animations,

  sections: {
    gifts: {
      title: 'Regalo',
      description:
        'Para mí lo más importante es tu presencia, pero si quieres hacerme un regalo, te dejo mis datos bancarios:',
      aliasLabel: 'ALIAS',
      alias: 'XXXXXX',
      holderLabel: 'Titular',
      holder: 'Nombre',
    },
    dressCode: {
      title: 'Dress Code',
      code: 'Formal - Elegante',
    },
    instagram: {
      title: 'Fotos del día',
      description: 'Invita a compartir las fotos de la celebración.',
      buttonText: 'Ver en Instagram',
      hashtag: HASHTAG,
      url: instagramExploreUrl(HASHTAG),
    },
  },

  expired: {
    kicker: 'Invitación de cumpleaños',
    pendingLead: 'Tienes una invitación pendiente para el cumpleaños de',
    hostsNote: 'La familia ya confirmó los arreglos finales con base en las respuestas recibidas a tiempo.',
    contactNote: 'con la familia.',
    footerNote: 'Si tienes dudas, contacta a la familia.',
    iframeTitle: 'Invitación de cumpleaños',
  },
};
