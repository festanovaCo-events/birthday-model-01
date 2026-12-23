import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';

export const MODEL_01_IDENTITY = {
  hero: {
    quote: WEDDING_INFO.quote.text,
    name: WEDDING_INFO.couple.fullName,
    ageNumber: '20',
    ageLabel: 'Veinte años',
  },
  calendar: {
    weekday: WEDDING_INFO.dates.weekday,
    month: WEDDING_INFO.dates.month,
    day: WEDDING_INFO.dates.day,
    year: WEDDING_INFO.dates.year,
    hoursLabel: WEDDING_INFO.dates.hoursLabel,
    startsAt: WEDDING_INFO.dates.countdownDate,
  },
  countdown: {
    startsAt: WEDDING_INFO.dates.countdownDate,
  },
  venue: {
    time: WEDDING_INFO.events.party.time,
    place: WEDDING_INFO.events.party.place,
    address: WEDDING_INFO.events.party.address,
    mapsUrl: WEDDING_INFO.events.party.mapsUrl,
    calendarUrl: WEDDING_INFO.events.party.calendarUrl,
  },
  dressCode: {
    code: WEDDING_INFO.sections.dressCode.code,
  },
  gifts: {
    description: WEDDING_INFO.sections.gifts.description,
    aliasLabel: WEDDING_INFO.sections.gifts.aliasLabel,
    alias: WEDDING_INFO.sections.gifts.alias,
    holderLabel: WEDDING_INFO.sections.gifts.holderLabel,
    holder: WEDDING_INFO.sections.gifts.holder,
  },
  rsvp: {
    deadline: WEDDING_INFO.confirmation.deadlineLabel,
  },
} as const;
