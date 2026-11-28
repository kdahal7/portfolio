tailwind.config = {
  theme: {
    extend: {
      colors: {
        darkBg: '#151515',
        cardBg: '#1c1b19',
        cardHover: '#292929',
        cardBorder: 'rgba(216, 201, 169, 0.14)',
        accent: '#A52A2A',
        accentHover: '#8a2020',
        accentGlow: 'rgba(165, 42, 42, 0.22)',
        accentAmber: '#D8C9A9',
        boneWhite: '#E9DFC9',
        textMuted: '#A6A29A'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Shippori Mincho"', '"Space Grotesk"', 'serif'],
        serifjp: ['"Shippori Mincho"', 'serif'],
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
