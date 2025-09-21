/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'italian-green': '#009246',
        'italian-red': '#CE2B37',
        'italian-white': '#FFFFFF',
        'lodge-gold': '#FFD700',
        'lodge-navy': '#1e3a8a'
      },
      fontFamily: {
        'serif': ['Georgia', 'Times New Roman', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
