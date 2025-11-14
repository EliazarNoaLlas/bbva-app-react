/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // BBVA Primary Colors
      colors: {
        'bbva-blue': {
          50: '#E6F0F8',
          100: '#CCE1F1',
          200: '#99C3E3',
          300: '#66A5D5',
          400: '#3387C7',
          500: '#0033A0', // accent
          600: '#1552A0', // light
          700: '#072146', // main
          800: '#001C3D', // dark
          900: '#001530',
        },
        'bbva-cyan': {
          50: '#E0F7FA',
          100: '#B2EBF2',
          500: '#00A7E1',
          600: '#0097C7',
          700: '#0087AD',
        },
        // Semantic Colors
        success: {
          50: '#E8F5E9',
          100: '#C8E6C9',
          500: '#4CAF50',
          600: '#43A047',
          700: '#388E3C',
        },
        warning: {
          50: '#FFF3E0',
          100: '#FFE0B2',
          500: '#FF9800',
          600: '#FB8C00',
          700: '#F57C00',
        },
        error: {
          50: '#FFEBEE',
          100: '#FFCDD2',
          500: '#F44336',
          600: '#E53935',
          700: '#D32F2F',
        },
        info: {
          50: '#E3F2FD',
          100: '#BBDEFB',
          500: '#2196F3',
          600: '#1E88E5',
          700: '#1976D2',
        },
        // Background Colors (using bbva prefix for better compatibility)
        'bbva-bg': {
          primary: '#FFFFFF',
          secondary: '#F4F4F4',
          tertiary: '#F8F8F8',
          overlay: 'rgba(0, 0, 0, 0.5)',
        },
        // Text Colors
        'bbva-text': {
          primary: '#072146',
          secondary: '#666666',
          tertiary: '#999999',
          inverse: '#FFFFFF',
          link: '#0033A0',
          'link-hover': '#1552A0',
        },
        // Border Colors
        'bbva-border': {
          default: '#D3D3D3',
          light: '#E9E9E9',
          focus: '#0033A0',
          error: '#F44336',
        },
        // Button Colors
        'bbva-button': {
          'primary-bg': '#0033A0',
          'primary-bg-hover': '#001C3D',
          'primary-text': '#FFFFFF',
          'secondary-bg': '#FFFFFF',
          'secondary-bg-hover': '#F4F4F4',
          'secondary-text': '#0033A0',
          'secondary-border': '#0033A0',
          disabled: '#D3D3D3',
          'disabled-text': '#999999',
        },
        // Form Colors
        'bbva-form': {
          'input-bg': '#FFFFFF',
          'input-border': '#D3D3D3',
          'input-border-focus': '#0033A0',
          'input-border-error': '#F44336',
          'input-text': '#072146',
          'input-placeholder': '#999999',
          'checkbox-border': '#D3D3D3',
          'checkbox-checked': '#0033A0',
        },
      },
      // Typography
      fontFamily: {
        primary: ['Benton Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        secondary: ['system-ui', '-apple-system', 'sans-serif'],
        sans: ['Benton Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '1.5' }],
        sm: ['14px', { lineHeight: '1.5' }],
        base: ['16px', { lineHeight: '1.5' }],
        lg: ['18px', { lineHeight: '1.5' }],
        xl: ['20px', { lineHeight: '1.4' }],
        '2xl': ['24px', { lineHeight: '1.4' }],
        '3xl': ['28px', { lineHeight: '1.3' }],
        '4xl': ['32px', { lineHeight: '1.3' }],
        '5xl': ['40px', { lineHeight: '1.2' }],
        '6xl': ['48px', { lineHeight: '1.2' }],
        '7xl': ['56px', { lineHeight: '1.2' }],
        '8xl': ['64px', { lineHeight: '1.2' }],
      },
      fontWeight: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },
      lineHeight: {
        tight: '1.2',
        normal: '1.5',
        relaxed: '1.75',
        loose: '2',
      },
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.025em',
        normal: '0',
        wide: '0.025em',
        wider: '0.05em',
      },
      // Spacing (based on 4px scale)
      spacing: {
        0: '0px',
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        7: '28px',
        8: '32px',
        9: '36px',
        10: '40px',
        12: '48px',
        14: '56px',
        16: '64px',
        20: '80px',
        24: '96px',
        28: '112px',
        32: '128px',
      },
      // Border Radius
      borderRadius: {
        none: '0px',
        sm: '4px',
        base: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
        full: '9999px',
        bbva: '8px',
      },
      // Shadows
      boxShadow: {
        none: 'none',
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        card: '0 2px 8px rgba(0, 0, 0, 0.1)',
        button: '0 2px 4px rgba(0, 0, 0, 0.12)',
        'elevation-1': '0 1px 3px rgba(0, 0, 0, 0.12)',
        'elevation-2': '0 2px 6px rgba(0, 0, 0, 0.12)',
        'elevation-3': '0 4px 12px rgba(0, 0, 0, 0.15)',
        'elevation-4': '0 8px 24px rgba(0, 0, 0, 0.15)',
        'elevation-5': '0 16px 48px rgba(0, 0, 0, 0.18)',
      },
      // Z-Index
      zIndex: {
        base: 0,
        dropdown: 1000,
        sticky: 1100,
        fixed: 1200,
        'modal-backdrop': 1300,
        modal: 1400,
        popover: 1500,
        tooltip: 1600,
      },
      // Transitions
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
        medium: '300ms',
        slow: '400ms',
        slower: '500ms',
      },
      transitionTimingFunction: {
        linear: 'linear',
        'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        bbva: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
    },
  },
  plugins: [],
}

