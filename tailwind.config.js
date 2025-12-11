/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Google Blue/Primary
        primary: {
            DEFAULT: '#4285F4',
            light: '#8AB4F8',
            dark: '#1967D2',
        },
        surface: {
            DEFAULT: '#ffffff',
            dark: '#202124',
            translucent: 'rgba(255, 255, 255, 0.8)',
            darkTranslucent: 'rgba(32, 33, 36, 0.8)',
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
