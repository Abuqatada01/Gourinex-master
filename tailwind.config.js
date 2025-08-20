// tailwind.config.js
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    dark: "#1e3523",   // Primary Dark Green
                    green: "#223828",  // Secondary Green
                    lightgreen: "#35503a",  // Secondary Green
                    accent: "#D9F82E", // Neon Yellow Accent
                    white: "#EFF3DF",  // Neutral White
                    gray: "#E6E6E6",   // Light Gray
                },
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
            },
            borderRadius: {
                xl: "1rem",  // For modern rounded card corners
                "2xl": "1.5rem",
            },
            boxShadow: {
                soft: "0 4px 12px rgba(0,0,0,0.1)", // Subtle card shadow
            },
        },
    },
    plugins: [],
};
