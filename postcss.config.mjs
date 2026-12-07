// Tailwind por PostCSS: funciona con webpack (`next build --webpack`), que es como compila el hosting.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
