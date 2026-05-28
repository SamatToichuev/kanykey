module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './styles/**/*.css',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF7F4',
        milk: '#FFF8F2',
        blush: '#F6D6DA',
        peach: '#F3E6DF',
        softText: '#3E3A39',
        muted: '#BDB6B3'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif']
      },
      boxShadow: {
        soft: '0 30px 80px rgba(62, 58, 57, 0.12)',
      },
    },
  },
  plugins: [],
}
