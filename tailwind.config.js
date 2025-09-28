tailwind.config = {
    theme: {
        extend: {
            colors: {
                'deep-blue': '#0F172A', // Dark primary background
                'deep-purple': '#170E3A', // Used for gradients/accents
                'teal-accent': '#2DD4BF', // Vibrant Teal for primary CTAs and accents
                'lime-accent': '#A7F3D0', // Subtle lime for glow/secondary accents
            },
            fontFamily: {
                montserrat: ['Montserrat', 'sans-serif'],
                opensans: ['Open Sans', 'sans-serif'],
            },
            // Custom keyframes for glowing effect
            keyframes: {
                glow: {
                    '0%, 100%': { 'box-shadow': '0 0 5px rgba(45, 212, 191, 0.4)' },
                    '50%': { 'box-shadow': '0 0 15px rgba(45, 212, 191, 0.8), 0 0 30px rgba(45, 212, 191, 0.2)' },
                }
            },
            animation: {
                glow: 'glow 3s ease-in-out infinite',
            }
        }
    }
}