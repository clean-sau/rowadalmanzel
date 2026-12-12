/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.jsx', './Art.jsx'],
  theme: {
    extend: {
      colors: { coal: '#171D26', deep: '#0E1218', tech: '#1769D2', amber: '#FF9D42', mist: '#F3F5F8', ink: '#202A38', muted: '#4A5568' },
      fontFamily: { display: ['Cairo', 'sans-serif'], sans: ['Tajawal', 'sans-serif'] }
    }
  },
  plugins: []
};
