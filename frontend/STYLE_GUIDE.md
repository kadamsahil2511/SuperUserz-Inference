# SuperUserz Style Guide

This document defines the design system for the SuperUserz application. All new UI components must follow these guidelines.

---

## 🎨 Colors

### Backgrounds
| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#0A0A0A` | Main background |
| `--bg-secondary` | `#111111` | Cards, sections |
| `--bg-tertiary` | `#1A1A1A` | Headers, elevated elements |
| `--bg-card` | `rgba(20, 20, 20, 0.8)` | Glassmorphism cards |

### Text
| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | `#FFFFFF` | Headings, primary content |
| `--text-secondary` | `#888888` | Subtitles, descriptions |
| `--text-muted` | `#555555` | Tertiary content, metadata |

### Accents
| Token | Value | Usage |
|-------|-------|-------|
| `--accent-green` | `#00FF41` | Terminal text, status indicators, active states |
| `--accent-blue` | `#0066FF` | Glow effects, links |

### Borders
| Token | Value |
|-------|-------|
| `--border-subtle` | `#222222` |
| `--border-light` | `#333333` |

---

## 📝 Typography

### Font Families
```css
--font-mono: 'Space Mono', 'JetBrains Mono', 'Fira Code', monospace;
--font-serif: 'Playfair Display', Georgia, serif;
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Usage
- **Headings (h1-h6)**: Use `--font-serif` (Playfair Display)
- **Body text**: Use `--font-sans` (Inter)
- **Code, badges, terminal**: Use `--font-mono` (Space Mono)

### Classes
- `.mono` - Applies monospace font
- `.serif` - Applies serif font

---

## 📐 Spacing

| Token | Value |
|-------|-------|
| `--space-xs` | 0.25rem (4px) |
| `--space-sm` | 0.5rem (8px) |
| `--space-md` | 1rem (16px) |
| `--space-lg` | 1.5rem (24px) |
| `--space-xl` | 2rem (32px) |
| `--space-2xl` | 3rem (48px) |
| `--space-3xl` | 4rem (64px) |
| `--space-4xl` | 6rem (96px) |

---

## 🔲 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 4px | Tags, small elements |
| `--radius-md` | 8px | Cards, inputs |
| `--radius-lg` | 16px | Large cards, modals |
| `--radius-xl` | 24px | Hero elements |
| `--radius-full` | 9999px | Pills, circular elements |

---

## ✨ Effects

### Glassmorphism
```css
.glass {
  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border-subtle);
}
```

### Status Badge (Terminal Style)
```jsx
<span className="status-badge">
  <span className="dot"></span>
  STATUS TEXT
</span>
```

### Terminal Frame
- Red/Yellow/Green dots header
- Dark background (`--bg-secondary`)
- Monospace font for content

### Noise Overlay
Applied globally via `.noise-overlay` - provides subtle texture

### Grid Background
60px grid pattern for depth

---

## 🔘 Buttons

### Primary Button
```jsx
<button className="btn btn-primary">LABEL</button>
```
- White background, dark text
- Uppercase, monospace font
- Hover: Scale + glow

### Outline Button
```jsx
<button className="btn btn-outline">LABEL</button>
```
- Transparent with border
- Hover: Fills white

### Bracket Effect
```jsx
<button className="btn btn-primary btn-bracket">LABEL</button>
```
- Adds `[ ]` brackets on hover

---

## ⚡ Transitions

| Token | Duration |
|-------|----------|
| `--transition-fast` | 150ms |
| `--transition-normal` | 250ms |
| `--transition-slow` | 400ms |

---

## 📱 Responsive Breakpoints

- **Mobile**: `max-width: 768px`
  - Reduced spacing
  - Smaller grid (40px)
