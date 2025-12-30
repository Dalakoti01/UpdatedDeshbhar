/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // New color scheme based on your requirements
        primary: {
          DEFAULT: '#6EC1D1', // Soft, professional teal/cyan
          light: '#8FD1DE',   // Lighter teal for hover states
          dark: '#5BA8B8'     // Darker teal for active states
        },
        accent: {
          DEFAULT: '#FFA500', // Orange for highlights and "New" badges
          light: '#FFB84D',   // Lighter orange
          dark: '#E69400'     // Darker orange
        },
        background: {
          DEFAULT: '#F0F7F7', // Very light blue-gray for main background
          white: '#FFFFFF',   // Pure white for cards
          light: '#F8FCFC'    // Even lighter blue-gray
        },
        text: {
          DEFAULT: '#2D3748', // Dark gray for primary text
          secondary: '#4A5568', // Medium gray for secondary text
          light: '#718096'    // Light gray for tertiary text
        },
        card: {
          DEFAULT: '#FFFFFF', // White backgrounds for cards
          border: '#E2E8F0'   // Subtle border color
        },
        success: {
          DEFAULT: '#22c55e', // modern green
          light: '#bbf7d0'
        },
        warning: {
          DEFAULT: '#f59e42',
          light: '#fef3c7'
        },
        error: {
          DEFAULT: '#ef4444',
          light: '#fee2e2'
        },
        neutral: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a'
        }
      },
      backgroundImage: theme => ({
        'hero-gradient': 'linear-gradient(90deg, #6EC1D1 0%, #8FD1DE 100%)',
        'section-gradient': 'linear-gradient(90deg, #F0F7F7 0%, #F8FCFC 100%)',
        'footer-gradient': 'linear-gradient(90deg, #6EC1D1 0%, #5BA8B8 100%)',
        'card-accent': 'linear-gradient(90deg, #FFA500 0%, #FFB84D 100%)',
      }),
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem'
      },
      boxShadow: {
        'soft': '0 2px 10px rgba(110, 193, 209, 0.1)',
        'hover': '0 4px 20px rgba(110, 193, 209, 0.15)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)'
      }
    }
  },
  plugins: []
};