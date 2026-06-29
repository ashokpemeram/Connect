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
          DEFAULT: '#003e59',
          container: '#1f5673',
          fixed: '#c6e7ff',
          'fixed-dim': '#9bcdef',
          'fixed-variant': '#104c68',
        },
        secondary: {
          DEFAULT: '#ae2858',
          container: '#fe6794',
          fixed: '#ffd9e0',
          'fixed-dim': '#ffb1c3',
          'fixed-variant': '#8d0741',
        },
        tertiary: {
          DEFAULT: '#543300',
          container: '#6f4912',
          fixed: '#ffddb7',
          'fixed-dim': '#f2bd7b',
          'fixed-variant': '#633f07',
        },
        accent: '#EA638C',
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
          'on-container': '#93000a',
        },
        surface: {
          DEFAULT: '#f9f9fc',
          dim: '#d9dadc',
          bright: '#f9f9fc',
          'container-lowest': '#ffffff',
          'container-low': '#f3f3f6',
          container: '#edeef0',
          'container-high': '#e7e8eb',
          'container-highest': '#e2e2e5',
          variant: '#e2e2e5',
        },
        on: {
          surface: '#191c1e',
          'surface-variant': '#41484d',
          background: '#191c1e',
          primary: '#ffffff',
          'primary-container': '#98caec',
          secondary: '#ffffff',
          'secondary-container': '#6a002e',
          tertiary: '#ffffff',
          'tertiary-container': '#f0ba79',
          error: '#ffffff',
        },
        outline: {
          DEFAULT: '#71787e',
          variant: '#c1c7ce',
        },
        background: '#f9f9fc',
      },
      borderRadius: {
        sm: '0.25rem', // 4px
        lg: '0.5rem', // 8px
        xl: '0.75rem', // 12px
        '2xl': '1rem', // 16px
      },
      spacing: {
        base: '4px',
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '40px',
        'container-max': '1440px',
        'sidebar-width': '260px',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
