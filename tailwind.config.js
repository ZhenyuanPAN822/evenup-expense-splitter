/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'], sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        ink: '#0b1110', paper: '#f5f8f6', card: '#ffffff', line: '#e3eae6', mute: '#7c8a84',
        brand: { 50:'#ecfdf5',100:'#d1fae5',200:'#a7f3d0',500:'#10b981',600:'#059669',700:'#047857',800:'#065f46',900:'#064e3b' },
        lime: '#84cc16',
      },
      boxShadow: { soft: '0 1px 2px rgba(11,17,16,.04), 0 10px 34px -14px rgba(11,17,16,.2)', lift: '0 16px 48px -16px rgba(11,17,16,.3)' },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem' },
      keyframes: { fadeUp: { '0%':{opacity:0,transform:'translateY(14px)'},'100%':{opacity:1,transform:'none'} } },
      animation: { fadeUp:'fadeUp .6s cubic-bezier(.2,.7,.2,1) both' },
    },
  },
  plugins: [],
}
