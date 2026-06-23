/** @type {import('tailwindcss').Config} */
// §2 디자인 토큰 — claudecode_hotam_prototype.md 그대로.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F6F3EE',
        surface: '#FFFFFF',
        'surface-soft': '#FBFAF7',
        primary: '#E54C00',
        'primary-pressed': '#C43F00',
        'primary-wash': '#FBEDE4',
        ink: '#1C1916',
        muted: '#635B53',
        faint: '#A39B91',
        hair: '#ECE8E1',
        success: '#2C7A53',
        warning: '#C77A12',
        error: '#C5392B',
        info: '#3A6E8C',
        ph: '#E7E2DA', // 이미지 플레이스홀더
      },
      fontFamily: { sans: ['Pretendard', 'system-ui', 'sans-serif'] },
      fontSize: {
        tiny: '11px',
        micro: '12px',
        caption: '13px',
        sm: '14px',
        base: '16px',
        h2: '18px',
        h1: '20px',
        display: '24px',
      },
      borderRadius: { sm: '4px', md: '8px', lg: '12px' },
      boxShadow: {
        s1: '0 1px 2px rgba(28,20,12,.04), 0 1px 8px rgba(28,20,12,.04)',
        s2: '0 2px 8px rgba(28,20,12,.06), 0 8px 24px rgba(28,20,12,.07)',
        s3: '0 8px 32px rgba(28,20,12,.12)',
        glow: '0 4px 16px rgba(229,76,0,.16)',
      },
    },
  },
  plugins: [],
}
