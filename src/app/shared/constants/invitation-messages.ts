import { WEDDING_INFO } from './wedding-info';

export const INVITATION_MESSAGES = {
  missingToken: 'Error: No se encontró la información de la invitación',
  loadError: 'Error al cargar los datos de la invitación',
  acceptError: 'Error al enviar la confirmación. Por favor, intenta nuevamente.',
  declineError: 'Error al rechazar la invitación. Por favor, intenta nuevamente.',
  accepted: '¡Felicidades! Has sido agendado',
  declined: 'Lamentamos que no puedas asistir. ¡Esperamos verte en otra ocasión!',
  close: 'Cerrar',
  wizard: {
    question: WEDDING_INFO.confirmation.question,
    attend: '¡Sí! Confirmo',
    decline: 'No puedo :(',
    sureTitle: '¿Estás seguro?',
    accept: 'Aceptar',
    declineTitle: '¿Estás seguro de no asistir?',
    declineMessage: 'Al confirmar que no puedes asistir, ya no podrás modificar esta decisión después.',
    declineSecondary: '¿Deseas continuar?',
    declineConfirm: 'Sí, confirmo que no asistiré',
    cancel: 'Cancelar',
    partialTitle: '¿Confirmar registro?',
    partialSecondary: 'No podrás modificar esto después. ¿Deseas continuar?',
    partialConfirm: 'Sí, confirmar',
    partialQuotas: (registered: number, seats: number): string =>
      `Solo estás registrando ${registered} de ${seats} cupos.`,
    loading: 'Cargando...',
    welcome: (name: string): string => `¡Bienvenido ${name}!`,
    companionsPrompt: 'Ingresa tus acompañantes',
    namePlaceholder: 'Nombre del acompañante',
    save: 'Guardar',
    guestList: (count: number, maximum: number): string =>
      `Lista de acompañantes (${count}/${maximum}):`,
    maximumGuests: (maximum: number): string => `Máximo ${maximum} acompañantes.`,
    assigned: 'Asignado',
    remove: 'Eliminar',
    send: 'Enviar',
  },
} as const;
