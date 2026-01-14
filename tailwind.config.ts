import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Aurora Green
        'aurora-green': {
          50: '#E8FFF4',
          100: '#C3F4DB',
          200: '#8BE9BC',
          300: '#4FDD9D',
          400: '#1FD186',
          500: '#00C46E',
          600: '#00A85E',
          700: '#008A4D',
          800: '#006D3D',
          900: '#004D2B',
        },
        // Aurora Blue
        'aurora-blue': {
          50: '#E5F6FF',
          100: '#B8E6FF',
          200: '#85D5FF',
          300: '#52C3FF',
          400: '#1FB0FF',
          500: '#009EEB',
          600: '#0087CF',
          700: '#006FB3',
          800: '#005896',
          900: '#003F6B',
        },
        // Aurora Purple
        'aurora-purple': {
          50: '#F5F0FF',
          100: '#E6D9FF',
          200: '#D4BFFF',
          300: '#BFA3FF',
          400: '#A985FF',
          500: '#9366FF',
          600: '#7C4DFF',
          700: '#6536E0',
          800: '#4E21C2',
          900: '#37109C',
        },
        // Aurora Pink
        'aurora-pink': {
          50: '#FFF0F7',
          100: '#FFD9EC',
          200: '#FFC0DF',
          300: '#FFA3D0',
          400: '#FF85C2',
          500: '#FF66B3',
          600: '#E54FA0',
          700: '#CC3A8D',
          800: '#B22679',
          900: '#8F1361',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
