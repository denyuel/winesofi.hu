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
        parchment: '#E6E2D8',
        vine: '#1E241C',
        vine_soft: '#2B3328',
        slate_copy: '#545B51',
        champagne: '#C8A86B',
        champagne_light: '#F5E6C4',
        amber_wine: '#C97A2B',
        amber_wine_dark: '#A8621E',
        vine_green: '#5D7430',
        fiora_red: '#C76D5C',
        lunara_green: '#7E9E84',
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
