# Frontend Project Configuration
Frontend: Next.js (App Router)
Styling: Tailwind CSS
Animations: GSAP / Framer Motion
Design: High-Empathy Glassmorphism

---

## 1. Tailwind Configuration (Custom Design System)
Custom theme extensions to match the Design System spec:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'gs-warm-bg': '#FDFBF7', // Off-white cream
        'gs-teal': '#008080',    // Signature Teal
        'gs-light-teal': '#B2DFDB',
        'gs-trust-blue': '#1A365D',
        'gs-charcoal': '#2D3748',
        'gs-slate': '#718096',
        'gs-accent-gold': '#E6C9A8',
      },
      backdropBlur: {
        'gentle': '10px',
        'deep': '25px',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
}
```
