tailwind.config = {
  theme: {
    extend: {
      colors: {
        darkBg: '#131418',
        cardBg: '#181a22',
        cardHover: '#1e212b',
        cardBorder: 'rgba(255, 255, 255, 0.07)',
        accent: '#c87948',
        accentHover: '#b56839',
        accentGlow: 'rgba(200, 121, 72, 0.18)',
        accentAmber: '#cba05c',
        boneWhite: '#eeedf0',
        textMuted: '#9aa0ac'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      animation: {
        'marquee-slow': 'marquee 30s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        }
      }
    }
  }
}
