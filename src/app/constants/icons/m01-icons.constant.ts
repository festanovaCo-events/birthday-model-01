import {
  CalendarLove01Icon,
  Dress04Icon,
  Flower01Icon,
  GiftIcon,
  NextIcon,
  PreviousIcon,
  RepeatIcon,
  ShuffleIcon,
  Suit02Icon,
} from '@hugeicons/core-free-icons';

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
