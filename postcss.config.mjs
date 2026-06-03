/*
 * postcss.config.mjs
 * PostCSS-oppsett. Tailwind v4 kjøres som en PostCSS-plugin.
 * Selve design-tokenene (farger, fonter, radius) defineres i app/globals.css.
 */

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}

export default config
