// Un import por icono: el índice del paquete carga ~6.000 archivos y agota la memoria del build en Vercel.
import CalendarLove01Icon from '@hugeicons/core-free-icons/CalendarLove01Icon';
import Dress04Icon from '@hugeicons/core-free-icons/Dress04Icon';
import Flower01Icon from '@hugeicons/core-free-icons/Flower01Icon';
import GiftIcon from '@hugeicons/core-free-icons/GiftIcon';
import NextIcon from '@hugeicons/core-free-icons/NextIcon';
import PreviousIcon from '@hugeicons/core-free-icons/PreviousIcon';
import RepeatIcon from '@hugeicons/core-free-icons/RepeatIcon';
import ShuffleIcon from '@hugeicons/core-free-icons/ShuffleIcon';
import Suit02Icon from '@hugeicons/core-free-icons/Suit02Icon';

export const M01_ICONS = {
  venue: Flower01Icon,
  dress: {
    suit: Suit02Icon,
    gown: Dress04Icon,
  },
  gifts: GiftIcon,
  rsvp: CalendarLove01Icon,
  player: {
    shuffle: ShuffleIcon,
    previous: PreviousIcon,
    next: NextIcon,
    repeat: RepeatIcon,
  },
} as const;

export const M01_ICON_SIZE = {
  venue: 34,
  dress: 52,
  gifts: 42,
  rsvp: 42,
  player: 18,
} as const;

export const M01_ICON_STROKE = 1.5;
