/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#2541b2',
        primary: '#1768AC',
        content: '#212B36',
        'red-btn': '#ed6347',
        'off-white': '#f7f7f7',
        grey: '#637381',
        bg: '#f5f5f5',
        link: '#007ace',
        subdued: '#637381',
        'banner-lighter': '#e0f5f5',
        'banner-dark': '#00848e',
        'banner-light': '#b7ecec',
      },
      fontFamily: {
        janna: ['"Janna LT"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,28,108,0.15), 0 0 0 1px rgba(0,28,108,0.05)',
        btn: '0 1px 0 0 rgba(188,188,188,0.05)',
        input: 'inset 0 1px 2px 0 rgba(0,28,108,0.2)',
        'input-focus': 'inset 0 1px 2px 0 rgba(0,28,108,0.2), 0 0 0 2px #1768AC',
      },
      screens: {
        phone: '380px',
        'tab-sm': '690px',
        tab: '768px',
        'desk-sm': '1024px',
      },
    },
  },
  plugins: [],
};
