/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js}",
    "./scripts/**/*.mjs"
  ],
  theme: {
    extend: {
      colors: {
        linen: '#FAF9F6',
        cream: '#FFF8EE',
        parchment: '#EADFD0',
        charcoal: '#1D1D1B',
        ink: '#0F172A',
        slate_copy: '#57534E',
        wine_orange: '#F49716',
        wine_orange_dark: '#D07C1F',
        wine_orange_deep: '#B86412',
        champagne: '#D4AF37',
        champagne_light: '#FFF3D6',
        wine_teal: '#007589',
        fiora_red: '#C76D5C',
        lunara_sage: '#7E9E84',
        lunessa_gold: '#A39356'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Kaushan Script"', 'cursive']
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography')
  ]
};
