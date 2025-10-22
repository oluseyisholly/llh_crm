/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [],
    theme: {
        extend: {
            fontFamily: {
                aptos: ['var(--font-aptos)', 'sans-serif']
            }
        },
        colors: {
            black: '#000000',
            white: '#ffffff',
            gray: {
                50: '#f9fafb',
                200: '#e5e7eb',
                400: '#9ca3af',
                600: '#4b5563',
                800: '#1f2937'
            },
            blue: {
                600: '#2563eb'
            },
            red: {
                600: '#dc2626'
            },
            teal: {
                600: '#0d9488',
                700: '#0f766e'
            }
        }
    },
    plugins: []
};
