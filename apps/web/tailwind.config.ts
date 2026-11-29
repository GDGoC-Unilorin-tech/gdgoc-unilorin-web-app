import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        google: {
          blue: "#4285F4",
          red: "#EA4335",
          yellow: "#FBBC04",
          green: "#34A853",
        },
        amber: "#F9AB00",
        blush: "#FCF3F2",
        cream: "#FDEFC8",
        ink: "#111111",
        footer: "#202124",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "Arial", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      maxWidth: {
        container: "1200px",
      },
      keyframes: {
        "marquee-left": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-right": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { translate: "0 0" },
          "50%": { translate: "0 -10px" },
        },
        "slide-down": {
          from: { opacity: "0", transform: "translateY(-0.5rem)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "cta-banner-reveal": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "cta-media-reveal": {
          from: { opacity: "0", transform: "translateX(32px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "badge-drop": {
          "0%": {
            transform: "translateY(calc(var(--u) * -700)) rotate(0deg)",
            animationTimingFunction: "cubic-bezier(.55,0,1,.45)",
          },
          "40%": {
            transform: "translateY(calc(var(--u) * 18)) rotate(0deg)",
            animationTimingFunction: "ease-out",
          },
          "52%": { transform: "translateY(calc(var(--u) * -8)) rotate(5deg)" },
          "64%": { transform: "translateY(calc(var(--u) * 5)) rotate(-4deg)" },
          "76%": {
            transform: "translateY(calc(var(--u) * -2)) rotate(2.5deg)",
          },
          "88%": { transform: "translateY(0) rotate(-1deg)" },
          "100%": { transform: "translateY(0) rotate(0deg)" },
        },
        swing: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "20%": {
            transform: "rotate(calc(var(--swing-angle) * 1))",
          },
          "40%": {
            transform: "rotate(calc(var(--swing-angle) * -0.8))",
          },
          "60%": {
            transform: "rotate(calc(var(--swing-angle) * 0.5))",
          },
          "80%": {
            transform: "rotate(calc(var(--swing-angle) * -0.25))",
          },
        },
      },
      animation: {
        "marquee-left": "marquee-left 40s linear infinite",
        "marquee-right": "marquee-right 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        "slide-down": "slide-down 180ms ease-out both",
        swing: "swing 900ms ease-in-out 1",
        "badge-drop": "badge-drop 1400ms both",
        "fade-up": "fade-up 500ms ease-out both",
        "fade-up-fast": "fade-up 300ms ease-out both",
        "fade-in": "fade-in 200ms ease-out both",
        "cta-banner-reveal": "cta-banner-reveal 600ms ease-out both",
        "cta-media-reveal": "cta-media-reveal 600ms ease-out 150ms both",
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.drop-layer[data-drop="hidden"]': {
          transform: "translateY(calc(var(--u) * -700))",
        },
        '.drop-layer[data-drop="dropping"]': {
          transformOrigin: "50% 0",
          willChange: "transform",
        },
        '.drop-layer[data-drop="landed"]': {
          transform: "none",
          animation: "none",
          willChange: "auto",
        },
      });
    }),
  ],
} satisfies Config;
