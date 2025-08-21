export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        scrollBehavior: {
          smooth: "smooth",
        },
      },
      animation: {
        "spin-slow": "spinSlow 10s linear infinite",
      },
      fontFamily: {
        khodkar: ["Khodkar", "IranYekanWeb"],
      },
    },
  },
  plugins: [],
};
