/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './services/**/*.{js,jsx}',
    './utils/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        border: 'var(--border)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        danger: 'var(--danger)',
        success: 'var(--success)',
        warning: 'var(--warning)',
      },
      boxShadow: {
        glow: '0 20px 60px rgba(15, 23, 42, 0.16)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at top left, rgba(34, 197, 94, 0.14), transparent 32%), radial-gradient(circle at top right, rgba(56, 189, 248, 0.18), transparent 28%), linear-gradient(135deg, rgba(255,255,255,0.96), rgba(241,245,249,0.92))',
        'mesh-dark': 'radial-gradient(circle at top left, rgba(34, 197, 94, 0.16), transparent 28%), radial-gradient(circle at top right, rgba(249, 115, 22, 0.14), transparent 24%), linear-gradient(135deg, rgba(2,6,23,0.94), rgba(15,23,42,0.97))',
      },
    },
  },
  plugins: [],
};
