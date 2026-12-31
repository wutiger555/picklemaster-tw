import designTokens from './src/styles/designTokens';

// 色階值在 src/styles/skin.css；網站與遊戲頁各一套，用 <html data-skin> 切換
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const scale = (name) => Object.fromEntries(STEPS.map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 色彩系統 - 導入 Design Tokens
      colors: {
        ...designTokens.colors,
        emerald: scale('emerald'),
        teal: scale('teal'),
        primary: scale('emerald'),
        blue: scale('blue'),
        secondary: scale('blue'),
        neutral: { ...scale('neutral'), 0: '#ffffff', 1000: '#000000' },
        // 球場本身的顏色：外圍綠、場內藍、廚房淺藍、球黃、對手球路的珊瑚紅、墨色
        turf: { DEFAULT: '#2C7A57', dark: '#1D5A3F', light: '#3C9470' },
        deck: { DEFAULT: '#1F5FAE', dark: '#174A8A', light: '#3D7FCC' },
        kitchen: { DEFAULT: '#7CC0E6', dark: '#4C9FCF', light: '#C4E3F4' },
        ball: { DEFAULT: '#E4F03F', dark: '#C3D021' },
        rally: { DEFAULT: '#F26444', dark: '#C9421F' },
        ink: '#10263D',
        paper: '#F4F8FB',
      },

      // 字體家族
      fontFamily: {
        sans: designTokens.fontFamily.sans,
        display: designTokens.fontFamily.display,
        round: ['"Chiron GoRound TC"', ...designTokens.fontFamily.sans],
        mono: designTokens.fontFamily.mono,
      },

      // 字級系統
      fontSize: {
        ...designTokens.fontSize,
      },

      // 字重
      fontWeight: {
        ...designTokens.fontWeight,
      },

      // 間距系統
      spacing: {
        ...designTokens.spacing,
      },

      // 陰影系統
      boxShadow: {
        ...designTokens.boxShadow,
      },

      // 圓角系統
      borderRadius: {
        ...designTokens.borderRadius,
      },

      // Z-Index
      zIndex: {
        ...designTokens.zIndex,
      },

      // 響應式斷點
      screens: {
        ...designTokens.screens,
      },

      // 動畫系統
      animation: {
        'bounce-slow': 'bounce 3s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'slide-in': 'slideIn 0.5s ease-out',
        'slide-down': 'slideDown 0.2s ease-out',
        'spin-slow': 'spin 15s linear infinite',
        'gradient-x': 'gradientX 15s ease infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'shimmer': 'shimmer 2s linear infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },

      keyframes: {
        gradientX: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(16, 185, 129, 0.6), 0 0 60px rgba(16, 185, 129, 0.4)' },
        },
      },

      // Backdrop 模糊
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        '3xl': '40px',
      },

      // 背景圖案
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
      },
    },
  },
  plugins: [],
}
