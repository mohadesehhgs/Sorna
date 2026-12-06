/** @type {import('tailwindcss').Config} */
module.exports = {
    // Every page that ships, or Tailwind purges the utilities the
    // campaign pages depend on and their layout silently collapses.
    content: ["./index.html", "./campaign/**/*.html", "./assets/js/**/*.js"],
    theme: {
        // Mirrors the breakpoint comment in assets/css/styles.css. `xl` is
        // pulled down to 1200 because that is where the two-column
        // scrollytelling starts; utilities and hand-written media queries
        // must not disagree about where the layout changes.
        screens: {
            sm: "480px",
            md: "768px",
            lg: "1024px",
            xl: "1200px",
            "2xl": "1440px"
        },
        extend: {
            colors: {
                brand: "#fc690d",
                navy: "#16124F"
            }
        }
    },
    corePlugins: {
        preflight: false // styles.css owns the reset
    },
    plugins: []
};
