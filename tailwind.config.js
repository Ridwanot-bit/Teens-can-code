/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "index.html",
    "about.html",
    "stem.html",
    "digitalinclusion.html",
    "./src/**/*.{html,js}",
  ],
  theme: {
    extend: {
      colors: {
        teenpurple: "rgb(51, 33, 111)",
        teenblue: "rgb(0,41,75)",
        teengreen: "rgb(97,206,112)",
        teenoffwhite: "rgb(245,245,245)",
        primary: "rgb(79,79,79)",
        darkwhite: "rgb(215,220,227)",
        kindablack: "rgb(17,18,18)",
        lightergreen: "rgb(208,249,198)",
        lightblue: "rgb(194,204,217)",
        sortablue: "rgb(42,61,77)",
        teenwhite: "rgb(250,250,250)",
        lightgreen: "rgb(208,249,198)",
      },
    },
  },
  plugins: [],
};
