# Frontend Design & UI Excellence

Follow these rules and patterns to ensure a premium, professional, and consistent UI/UX for the Light of Islam platform.

## 1. Typography System
Use a consistent type scale. Avoid arbitrary font sizes.
- **Font Family**: Primary: `Inter` (sans), Secondary/Arabic: `Amiri` (serif).
- **Scale**:
  - `text-xs`: 12px (Captions, Overlines)
  - `text-sm`: 14px (Secondary Body, Small Labels)
  - `text-base`: 16px (Default Body Content)
  - `text-lg`: 18px (Large Body, Sub-headers)
  - `text-xl`: 20px (Section Headers)
  - `text-2xl`: 24px (H3)
  - `text-3xl`: 30px (H2)
  - `text-4xl`: 36px (H1)
  - `text-5xl`: 48px (Display/Hero)

## 2. Spacing & Layout
Strictly adhere to the **8px grid system**.
- **Base Unit**: 8px (`1rem` = 16px, `0.5rem` = 8px).
- **Increments**: 4 (0.25rem), 8 (0.5rem), 12 (0.75rem), 16 (1rem), 24 (1.5rem), 32 (2rem), 48 (3rem), 64 (4rem).
- **Container Padding**: Use `px-4 md:px-8` for page wrappers.
- **Stacking**: Use `space-y-*` or `gap-*` to maintain vertical rhythm.

## 3. Color Strategy
Never use random hex codes. Use the defined HSL variables or Tailwind tokens.
- **Primary**: `hsl(var(--primary))` - Main actions and branding (Islamic Blue/Green).
- **Accent/Highlight**: `gold` shades - Rewards, premium features, Islamic aesthetic touches.
- **Neutral**: `slate` or `gray` for text, borders, and backgrounds.

## 4. Component Patterns
### Buttons
- **Standard**: `rounded-lg px-4 py-2 font-medium transition-all duration-200`.
- **States**: 
  - Hover: Subtle scale up (`hover:scale-[1.02]`) or opacity shift.
  - Active: Subtle scale down (`active:scale-[0.98]`).

### Cards
- **Style**: `bg-card border border-border/50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow`.

## 5. Avoid "Generic AI Aesthetic"
- **Realism over Glow**: Avoid excessive neon glows. Use clean borders and soft shadows.
- **Purposeful Animation**: Use `framer-motion` for meaningful transitions.
- **Islamic Design**: Incorporate subtle geometric motifs.
