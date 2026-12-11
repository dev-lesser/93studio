import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

/* Toss-style: one blue, cool greys, large rounded surfaces, tight Pretendard type. */
export const studioTheme = defineTheme({
  name: 'studio93',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {family: 'Pretendard Variable', fallbacks: 'Pretendard, -apple-system, Segoe UI, sans-serif'},
    heading: {family: 'Pretendard Variable', fallbacks: 'Pretendard, -apple-system, Segoe UI, sans-serif', weight: 'bold'},
  },
  radius: {base: 12, multiplier: 1.4},
  components: {button: {base: {borderRadius: 'var(--radius-md)'}}},
  tokens: {
    '--color-accent': ['#3182f6', '#4593fc'],
    '--color-background-body': ['#ffffff', '#17171c'],
    '--color-background-surface': ['#f2f4f6', '#202027'],
    '--color-text-primary': ['#191f28', '#f2f4f6'],
    '--color-text-secondary': ['#4e5968', '#b0b8c1'],
  },
});
