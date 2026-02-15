# AdMatrix Design System

## 1. Core Principles
- **Premium Aesthetics**: Dark mode default, sleek, high-contrast.
- **Neon Accents**: Electric Purple and Neon Cyan for interactive elements.
- **Glassmorphism**: Translucent panels with blur effects for depth.
- **Grid-First**: The core layout is a responsive, interactive grid.

## 2. Color Palette

### Backgrounds
- **Primary Background**: `#111111` (Deep Charcoal/Matte Black)
- **Secondary Background**: `#1a1a1a` (Slightly lighter, for cards)
- **Glass Background**: `rgba(255, 255, 255, 0.05)` with `backdrop-filter: blur(10px)`

### Accents
- **Primary Accent (Electric Purple)**: `#8A2BE2`
- **Secondary Accent (Neon Cyan)**: `#00FFFF`
- **Success**: `#00FF7F` (Spring Green - Neon variant)
- **Error**: `#FF0055` (Neon Red/Pink)
- **Warning**: `#FFD700` (Gold - Neon variant)

### Typography
- **Headings**: `#FFFFFF`
- **Body Text**: `#E0E0E0`
- **Muted Text**: `#A0A0A0`

## 3. Typography
- **Font Family**: 'Inter', sans-serif (Google Fonts)
- **H1**: 3rem, Bold, localized letter spacing.
- **H2**: 2rem, Semi-Bold.
- **Body**: 1rem, Regular.
- **Button Text**: 0.9rem, Bold, Uppercase, Tracking-wide.

## 4. Components

### Grid System
- **Container**: CSS Grid with dynamic columns `repeat(auto-fill, minmax(100px, 1fr))`.
- **Gap**: `4px` to `8px`.
- **Cell**: Aspect ratio 1:1 or 16:9 depending on ad slot type.

### Buttons
- **Primary**: Gradient background (`linear-gradient(135deg, #8A2BE2, #00FFFF)`), rounded corners (`12px`), white text, glow effect on hover.
- **Secondary**: Transparent background, 2px border (accent color), neon glow text.

### Modals
- **Overlay**: `rgba(0, 0, 0, 0.8)` backdrop.
- **Container**: Glassmorphism effect, rounded `16px`, standard padding `2rem`.
- **Animation**: Fade-in + Scale up (`transform: scale(0.95) -> scale(1)`).

### Input Fields
- **Background**: `rgba(255, 255, 255, 0.05)`.
- **Border**: 1px solid `rgba(255, 255, 255, 0.1)`.
- **Focus**: Border turns `#8A2BE2` with box-shadow glow.

## 5. Interactions
- **Hover**: Elements scale up slightly (`1.02`), borders glow.
- **Click**: Active state scale down (`0.98`).
- **Loading**: Skeleton loaders with shimmering gradient.
