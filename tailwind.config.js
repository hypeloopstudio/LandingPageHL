/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#000000',
                'accent-pink': '#ff00cc',
                'accent-purple': '#9900ff',
                'accent-cyan': '#00ccff',
                'accent-blue': '#00ccff', // Mapping both
            },
            fontFamily: {
                sans: ['Montserrat', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
