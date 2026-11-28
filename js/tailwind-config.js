tailwind.config = {
  theme: {
    extend: {
      colors: {
        darkBg: '#F3EFE4',
        cardBg: '#EAE3D2',
        cardHover: '#E2D9C5',
        cardBorder: 'rgba(30, 29, 27, 0.14)',
        accent: '#A52A2A',
        accentHover: '#872020',
        accentGlow: 'rgba(165, 42, 42, 0.16)',
        accentAmber: '#7A6855',
        boneWhite: '#1E1D1B',
        textMuted: '#5C5850'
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
