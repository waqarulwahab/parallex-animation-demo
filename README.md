# GlobalTrade Co. - Trading Company Website

A stunning, modern parallax landing page for a global trading company built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🌟 Features

- ✨ **Multi-Layer Parallax** - 5 dynamic layers with trading/finance themed backgrounds
- 📜 **Scroll-Based Parallax** - Smooth depth perception with layered movement
- 🖱️ **Mouse-Based Parallax** - Interactive cursor response
- 🎬 **Looping Animations** - Continuous drift effects on key layers
- 📱 **Fully Responsive** - Optimized for all devices
- ⚡ **60fps Performance** - Buttery smooth animations
- 🎨 **Modern Design** - Glassmorphism, gradients, and professional aesthetics

## 🏢 Sections

1. **Hero Section** - Eye-catching headline with CTAs
2. **Services** - 6 comprehensive trading services with icons
3. **Statistics** - Company achievements and impact
4. **Why Choose Us** - Key differentiators
5. **Testimonials** - Client reviews and ratings
6. **Call-to-Action** - Final conversion section

## 🚀 Live Features

- **Commodity Trading** - Agricultural products, metals, energy
- **Forex Trading** - 24/7 currency exchange
- **Import & Export** - Global logistics solutions
- **Market Analysis** - Professional insights
- **Trade Finance** - Letters of credit, financing
- **Consulting** - Strategic business guidance

## 📁 Project Structure

```
src/
├── components/
│   ├── ParallaxLayer.tsx    # Individual parallax layer
│   └── ParallaxScene.tsx    # Main scene with all content
├── hooks/
│   └── useParallax.ts       # Custom hooks for tracking
├── App.tsx                  # Header, footer, layout
└── index.css                # Global styles
```

## 🎯 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Unsplash Images** - High-quality stock photos

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization Guide

### Replacing Placeholder Images

1. Place your JPG/PNG files in `public/assets/`
2. Update image paths in `src/components/ParallaxScene.tsx`
3. Recommended image size: 1920x1080 or larger

### Adjusting Parallax Settings

In `ParallaxScene.tsx`, modify the layer configuration:

```typescript
{
  scrollSpeed: 0.5,      // Higher = faster scroll parallax
  mouseIntensity: 1.2,   // Higher = more mouse movement
  enableLoop: true,      // Enable continuous animation
  loopDuration: 60,      // Animation speed in seconds
  opacity: 0.8,          // Layer transparency
  blur: 2,               // Blur effect in pixels
}
```

### Layer Depth Tips

- **Background** (furthest): scrollSpeed < 0.5, mouseIntensity < 1
- **Mid-ground**: scrollSpeed 0.5-1.0, mouseIntensity 1-1.5
- **Foreground** (closest): scrollSpeed > 1.5, mouseIntensity > 1.5

## Performance Optimization

- Scroll and mouse events use `requestAnimationFrame`
- Resize events are debounced (150ms)
- Smooth spring physics via Framer Motion
- Images should be optimized (compressed JPGs recommended)

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **PostCSS & Autoprefixer** - CSS processing

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Credits

Built as a demo project for showcasing modern web animation techniques.
