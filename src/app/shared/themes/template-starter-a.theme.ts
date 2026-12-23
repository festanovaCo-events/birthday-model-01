import { BASE_THEME_ANIMATIONS, BASE_THEME_ASSETS } from './theme-assets';
import { WeddingTheme } from './theme.types';

export const TEMPLATE_STARTER_A: WeddingTheme = {
  name: 'starter-a',
  displayName: 'Azul acuarela',
  palette: {
    primary: '#5B7C99',
    primaryDark: '#3D5870',
    primarySoft: '#8AA4BB',
    primaryLight: '#D6E4EF',
    coupleSeparatorText: '#4F7190',
    cardHeading: '#3F5D78',
    accent: '#7A9BB5',
    heading: '#3F5D78',
    text: '#3A4A58',
    surface: '#F7FBFD',
    surfaceAlt: '#E7F0F6',
    muted: '#7A8B99',
    overlay: 'rgba(63, 93, 120, 0.60)',
    success: '#5B7C99',
    info: '#7A9BB5',
    border: '#C9D8E4',
  },
  assets: BASE_THEME_ASSETS,
  animations: BASE_THEME_ANIMATIONS,
};
