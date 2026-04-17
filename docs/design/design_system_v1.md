# Design System & Variable Specifications - v1
Project: gentlesprings.care Redesign
Focus: Modern Glassmorphism, High-Trust Color Palette, & Organic Motion

---

## 1. The Color Palette (The "Warm Trust" System)
We avoid pure black and pure white to remove the clinical/AI feel. We use "Off-Whites" and "Deep Tones" to create a cozy, professional atmosphere.

### Primary Brand Colors (From Logo)
- **Signature Teal:** `#008080` (Base) $\rightarrow$ **Light Teal:** `#B2DFDB` (Accents)
- **Deep Trust Blue:** `#1A365D` (Use for primary headings and contrast)

### Environmental Colors (The "Human" Touch)
- **Warm Background:** `#FDFBF7` (Soft cream/beige. Replaces pure white for a homey feel).
- **Accent Warmth:** `#E6C9A8` (Soft gold/sand. Use for subtle highlights and organic shapes).
- **Text - Primary:** `#2D3748` (Deep charcoal gray. Easier on the eyes than pure black).
- **Text - Secondary:** `#718096` (Muted slate for sub-headings).

---

## 2. Glassmorphism Specifications
To avoid "visual noise," we apply glass effects only to floating elements. We use a "layered frost" approach.

### The "Gentle Frost" (Low Intensity)
*Used for: Floating Nav, subtle section dividers.*
- **Fill:** `rgba(255, 255, 255, 0.4)`
- **Backdrop Blur:** `10px`
- **Border:** `1px solid rgba(255, 255, 255, 0.3)`
- **Shadow:** `0 4px 30px rgba(0, 0, 0, 0.05)`

### The "Deep Frost" (High Intensity)
*Used for: Primary CTA Cards, Conversational Form, Trust Pillars.*
- **Fill:** `rgba(255, 255, 255, 0.7)`
- **Backdrop Blur:** `25px`
- **Border:** `1px solid rgba(255, 255, 255, 0.5)`
- **Shadow:** `0 8px 32px rgba(0, 0, 0, 0.1)`

---

## 3. Typography System
We combine a timeless Serif for emotion and a clean Sans-Serif for clarity.

- **Headings (Serif):** *Playfair Display* or *Lora*.
    - *Style:* Semi-bold, tight letter spacing.
    - *Purpose:* Conveys legacy, dignity, and personalized care.
- **Body & Buttons (Sans-Serif):** *Inter* or *Montserrat*.
    - *Style:* Regular/Medium weight, generous line-height (`1.6`).
    - *Purpose:* Modernity, accessibility, and easy readability for older adults.

---

## 4. Animation & Motion Variables
Animations will be "Breathable," meaning they avoid abrupt stops and starts.

- **Standard Easing:** `cubic-bezier(0.4, 0, 0.2, 1)` (The "Smooth" curve).
- **The "Drift" Effect:** 
    - Elements move `y: -20px` to `y: 0` over `0.8s`.
    - Opacity transitions from `0` $\rightarrow$ `1`.
- **Spring Interaction:**
    - Scale on hover: `1.0` $\rightarrow$ `1.03` with a slight bounce (`stiffness: 100, damping: 10`).
- **Scroll Trigger:** 
    - Elements trigger reveal when `top: 85%` of the viewport is reached.
