/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F97316',
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
        },
        accent: {
          DEFAULT: '#FB7185',
          50: '#FFF1F2',
          100: '#FFE4E6',
          200: '#FECDD3',
          300: '#FDA4AF',
          400: '#FB7185',
          500: '#F43F5E',
          600: '#E11D48',
        },
        background: '#EF4444',
        surface: '#FFF8F3',
        text: {
          DEFAULT: '#1E293B',
          muted: '#64748B',
          light: '#94A3B8',
        },
        border: '#E2E8F0',
      },
      fontFamily: {
        heading: ['Fredoka', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        heading: '-0.01em',
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '24px',
        '3xl': '30px',
      },
      boxShadow: {
        'card': '0 20px 25px -5px rgb(249 115 22 / 0.1), 0 8px 10px -6px rgb(249 115 22 / 0.1)',
        'card-hover': '0 25px 30px -5px rgb(249 115 22 / 0.15), 0 10px 12px -6px rgb(249 115 22 / 0.15)',
        'accent': '0 20px 25px -5px rgb(251 113 133 / 0.15), 0 8px 10px -6px rgb(251 113 133 / 0.1)',
      },
    },
  },
  plugins: [],
}
