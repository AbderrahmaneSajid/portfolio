module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    fontFamily: {
      primary: 'Inter',
      secondary: 'Inter',
      tertiary: 'Inter',
    },
    container: {
      padding: {
        DEFAULT: '15px',
      },
    },
    screens: {
      ab:'800px',
      sm: '640px',
      md: '768px',
      lg: '960px',
      xl: '1200px',
    },
    extend: {
      colors: {
        primary: '#0b1120',
        accent: '#60A5FA',
      },
    },
  },
  plugins: [],
};
