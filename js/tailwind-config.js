tailwind.config = {
  theme: {
    extend: {
      colors: {
        darkBg: '#232220',
        cardBg: '#2c2b28',
        cardHover: '#353330',
        cardBorder: 'rgba(226, 217, 200, 0.10)',
        accent: '#b57860',
        accentHover: '#9e654f',
        accentGlow: 'rgba(181, 120, 96, 0.14)',
        accentAmber: '#cbbda5',
        boneWhite: '#e4ddd0',
        textMuted: '#a39d93'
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
