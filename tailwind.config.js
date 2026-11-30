/** Colours and fonts come from CSS variables set at runtime from src/config/site.config.ts */
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        stone: v('stone'), paper: v('paper'), ink: v('ink'), teal: v('teal'),
        terra: v('terra'), brass: v('brass'), mute: v('mute'), line: v('line'),
      },
      fontFamily: { display: 'var(--f-display)', sans: 'var(--f-body)' },
      maxWidth: { site: '1360px' },
      transitionTimingFunction: { soft: 'cubic-bezier(.22,.61,.36,1)' },
      borderRadius: { xs: '2px' },
    },
  },
  plugins: [],
};
