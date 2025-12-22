import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  // Tailwind v4는 자동 감지하지만, 명시적으로 지정하는 것이 안전합니다.
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: "class", // 다크 모드 활성화
  safelist: [
    // CategoryCard에서 사용하는 gradient 클래스들
    'from-indigo-500',
    'to-cyan-500',
    'from-purple-500',
    'to-pink-500',
    'from-blue-500',
    'to-indigo-500',
    'from-cyan-500',
    'to-teal-500',
    'from-violet-500',
    'to-purple-500',
  ],
  theme: {
    extend: {
      colors: {
        // 디자인 시스템 컬러 (DesignSystemPage에서 추출)
        navy: {
          900: "#0F172A",
          800: "#1E293B",
        },
        indigo: {
          500: "#6366F1",
          900: "#312E81",
        },
        cyan: {
          400: "#06B6D4",
        },
        slate: {
          300: "#CBD5E1",
        },
      },
      fontFamily: {
        sans: ["Pretendard", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      // 커스텀 애니메이션 정의
      animation: {
        blob: "blob 10s infinite",
      },
      keyframes: {
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
      },
    },
  },
  plugins: [animate], // 설치한 플러그인 등록
} satisfies Config;
