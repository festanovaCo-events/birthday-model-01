import type { CountdownUnit } from '../identity/countdown-units.constant';

export const MODEL_01_INFO = {
  hero: {
    kicker: 'Cumpleaños',
    photoAlt: 'Katherina con globos azules y un pastel de cumpleaños',
    playLabel: 'Dale play',
    pauseLabel: 'Pausar',
    progressLabel: 'Progreso de la canción',
    shuffleLabel: 'Aleatorio',
    previousLabel: 'Canción anterior',
    nextLabel: 'Canción siguiente',
    repeatLabel: 'Repetir',
  },
  calendar: {
    monthTitle: 'El gran día',
    weekdays: ['DOM', 'LUN', 'MAR', 'MIE', 'JUE', 'VIE', 'SAB'],
  },
  countdown: {
    kicker: 'Solo faltan',
    units: {
      days: 'Días',
      hours: 'Horas',
      minutes: 'Minutos',
      seconds: 'Segundos',
    } satisfies Record<CountdownUnit, string>,
  },
  venue: {
    kicker: 'Recepción',
    mapsButton: 'Ver ubicación',
    calendarButton: 'Agendar la fecha',
  },
  dressCode: {
    title: 'Código de vestimenta',
  },
  gifts: {
    title: 'Sugerencia de regalo',
  },
  rsvp: {
    title: 'Confirmar asistencia',
    text: 'Agradecemos que confirmes tu asistencia antes del',
    buttonText: 'Confirmar',
  },
  closing: {
    lead: 'Esperamos contar con tu presencia.',
    thanks: '¡Muchas gracias!',
  },
  guide: {
    title: 'No olvides confirmar tu asistencia',
    body: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    confirm: 'Confirmar asistencia',
    later: 'Más tarde',
  },
} as const;
