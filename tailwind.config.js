/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0B0B0B",    // Matte Black
                secondary: "#D4AF37",  // Metallic Gold
                accent: "#1C1C1C",     // Dark Grey
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            backgroundImage: {
                'gold-gradient': 'linear-gradient(135deg, #BF953F, #FCF6BA, #b38728, #fbf5b7, #aa771c)',
            }
        },
    },
    plugins: [],
}
