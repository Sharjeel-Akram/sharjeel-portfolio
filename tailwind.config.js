/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        card: 'var(--card)',
        elevated: 'var(--elevated)',
        'primary-text': 'var(--primary-text)',
        'muted-text': 'var(--muted-text)',
        'subtle-text': 'var(--subtle-text)',
        accent: 'var(--accent)',
        'border-default': 'var(--border-default)',
        'border-hover': 'var(--border-hover)',
        success: 'var(--success)',
      },
      fontFamily: {
        heading: ['var(--font-bricolage)', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      maxWidth: {
        container: '1200px',
      },
      spacing: {
        section: '120px',
        'section-mobile': '80px',
      },
      borderRadius: {
        card: '12px',
      },
      transitionDuration: {
        default: '200ms',
      },
      keyframes: {
        'testimonial-marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'testimonial-marquee':
          'testimonial-marquee 42s linear infinite',
      },
    },
  },
  plugins: [],
}
