# Food Storage Management App - Design System

## Overview
This design system defines the visual language, components, and guidelines for the Food Storage Management App. It ensures consistency across all interfaces while maintaining a clean, modern, and health-focused aesthetic.

## Color Palette

### Primary Colors
```css
/* Forest Green - Primary brand color */
--forest-green: #4A7C59
--forest-green-hover: #3a6147
--forest-green-light: rgba(74, 124, 89, 0.1)
--forest-green-medium: rgba(74, 124, 89, 0.2)

/* Sky Blue - Secondary brand color */
--sky-blue: #87CEEB
--sky-blue-hover: #6bb6d6
--sky-blue-light: rgba(135, 206, 235, 0.1)
--sky-blue-medium: rgba(135, 206, 235, 0.2)
```

### Accent Colors
```css
/* Coral - High fat foods, warnings */
--coral: #FF7F50
--coral-light: rgba(255, 127, 80, 0.1)

/* Gold - Calories, achievements */
--gold: #FFD700
--gold-light: rgba(255, 215, 0, 0.1)
```

### Neutral Colors
```css
/* Text Colors */
--text-primary: #333333
--text-secondary: #666666
--text-muted: #999999

/* Background Colors */
--bg-white: #FFFFFF
--bg-light: #F8F9FA
--bg-gray: #E5E5E5
--bg-gray-dark: #d0d0d0
```

### Status Colors
```css
/* Success - Fresh items */
--success: #4A7C59
--success-light: rgba(74, 124, 89, 0.1)

/* Warning - Expiring soon */
--warning: #FFD700
--warning-light: rgba(255, 215, 0, 0.1)

/* error - Expired items */
--error: #FF6B6B
--error-light: rgba(255, 107, 107, 0.1)
```

## Typography

### Font Family
```css
/* System font stack for optimal performance */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
```

### Font Weights
```css
--font-normal: 400
--font-medium: 500
--font-semibold: 600
--font-bold: 700
```

### Font Sizes & Line Heights
```css
/* Headings */
--text-3xl: 1.875rem; /* 30px - Main titles */
--text-2xl: 1.5rem;   /* 24px - Section titles */
--text-xl: 1.25rem;   /* 20px - Card titles */
--text-lg: 1.125rem;  /* 18px - Subsection titles */

/* Body Text */
--text-base: 1rem;    /* 16px - Body text */
--text-sm: 0.875rem;  /* 14px - Secondary text */
--text-xs: 0.75rem;   /* 12px - Labels, captions */

/* Line Heights */
--leading-tight: 1.2  /* 120% - Headings */
--leading-normal: 1.5 /* 150% - Body text */
--leading-relaxed: 1.6 /* 160% - Long form content */
```

## Spacing System

### Base Unit: 8px
All spacing follows an 8px grid system for consistency.

```css
/* Spacing Scale */
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
```

### Component Spacing
```css
/* Cards */
--card-padding: 1.5rem; /* 24px */
--card-gap: 1.5rem;     /* 24px */

/* Buttons */
--button-padding-x: 1.5rem; /* 24px */
--button-padding-y: 0.75rem; /* 12px */

/* Forms */
--input-padding-x: 1rem;    /* 16px */
--input-padding-y: 0.75rem; /* 12px */
```

## Border Radius

### Radius Scale
```css
--radius-sm: 0.5rem;   /* 8px - Small elements */
--radius-md: 0.75rem;  /* 12px - Buttons, inputs */
--radius-lg: 1rem;     /* 16px - Cards */
--radius-xl: 1.5rem;   /* 24px - Large cards */
--radius-2xl: 2rem;    /* 32px - Modals */
--radius-3xl: 3rem;    /* 48px - Special containers */
--radius-full: 9999px; /* Full rounded */
```

## Shadows

### Shadow System
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

## Component Patterns

### Buttons

#### Primary Button
```css
background: linear-gradient(135deg, #4A7C59, #87CEEB);
color: white;
padding: 0.75rem 1.5rem;
border-radius: 1rem;
font-weight: 600;
transition: all 0.2s ease;

/* Hover State */
transform: translateY(-1px);
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
```

#### Secondary Button
```css
background: rgba(74, 124, 89, 0.1);
color: #4A7C59;
border: 1px solid rgba(74, 124, 89, 0.2);
padding: 0.75rem 1.5rem;
border-radius: 1rem;
font-weight: 500;
```

### Cards

#### Standard Card
```css
background: white;
border-radius: 1.5rem;
padding: 1.5rem;
box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
border: 2px solid transparent;
transition: all 0.3s ease;

/* Hover State */
transform: scale(1.02);
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
```

#### Status Cards
```css
/* Fresh */
border-color: rgba(74, 124, 89, 0.2);
background: linear-gradient(135deg, rgba(74, 124, 89, 0.05), rgba(135, 206, 235, 0.05));

/* Expiring Soon */
border-color: rgba(255, 215, 0, 0.3);
background: rgba(255, 215, 0, 0.05);

/* Expired */
border-color: rgba(255, 107, 107, 0.3);
background: rgba(255, 107, 107, 0.05);
```

### Forms

#### Input Fields
```css
background: white;
border: 1px solid #E5E5E5;
border-radius: 1rem;
padding: 0.75rem 1rem;
font-size: 0.875rem;
transition: all 0.2s ease;

/* Focus State */
outline: none;
border-color: #4A7C59;
box-shadow: 0 0 0 3px rgba(74, 124, 89, 0.1);
```

#### Select Dropdowns
```css
appearance: none;
background: white url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e") no-repeat right 0.75rem center;
background-size: 1rem;
```

## Gradients

### Brand Gradients
```css
/* Primary Gradient */
--gradient-primary: linear-gradient(135deg, #4A7C59, #87CEEB);

/* Background Gradients */
--gradient-bg-light: linear-gradient(135deg, rgba(229, 229, 229, 1), rgba(135, 206, 235, 0.2));
--gradient-bg-card: linear-gradient(135deg, rgba(74, 124, 89, 0.05), rgba(135, 206, 235, 0.05));

/* Status Gradients */
--gradient-success: linear-gradient(135deg, #4A7C59, #87CEEB);
--gradient-warning: linear-gradient(135deg, #FFD700, #FF7F50);
--gradient-calories: linear-gradient(135deg, #FFD700, #FF7F50);
```

## Animation & Transitions

### Timing Functions
```css
--ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Duration Scale
```css
--duration-fast: 150ms;
--duration-normal: 200ms;
--duration-slow: 300ms;
--duration-slower: 500ms;
```

### Common Transitions
```css
/* Hover Effects */
transition: all 0.2s ease;
transform: translateY(-1px);

/* Scale Effects */
transition: transform 0.3s ease;
transform: scale(1.02);

/* Color Transitions */
transition: color 0.2s ease, background-color 0.2s ease;
```

## Breakpoints

### Responsive Design
```css
/* Mobile First Approach */
--breakpoint-sm: 640px;   /* Small devices */
--breakpoint-md: 768px;   /* Medium devices */
--breakpoint-lg: 1024px;  /* Large devices */
--breakpoint-xl: 1280px;  /* Extra large devices */
--breakpoint-2xl: 1536px; /* 2X large devices */
```

### Usage Examples
```css
/* Mobile: Base styles */
.component { /* mobile styles */ }

/* Tablet and up */
@media (min-width: 768px) {
  .component { /* tablet styles */ }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .component { /* desktop styles */ }
}
```

## Icon System

### Icon Library
- **Primary**: Lucide React icons
- **Size Scale**: 12px, 16px, 20px, 24px, 32px
- **Colors**: Match text colors or use accent colors

### Icon Usage
```jsx
// Standard sizes
<Icon size={16} /> // Small
<Icon size={20} /> // Medium (default)
<Icon size={24} /> // Large

// Colored icons
<Icon className="text-[#4A7C59]" />
<Icon className="text-[#87CEEB]" />
```

## Layout Patterns

### Grid Systems
```css
/* Card Grids */
.grid-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

/* Stats Grid */
.grid-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
```

### Flexbox Patterns
```css
/* Center Content */
.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Space Between */
.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

## Accessibility

### Color Contrast
- **Text on White**: Minimum 4.5:1 ratio
- **Text on Colored Backgrounds**: Minimum 3:1 ratio
- **Interactive Elements**: Minimum 3:1 ratio

### Focus States
```css
.focusable:focus {
  outline: 2px solid #4A7C59;
  outline-offset: 2px;
}
```

### Screen Reader Support
- Use semantic HTML elements
- Provide alt text for images
- Use ARIA labels where needed

## Usage Guidelines

### Do's
- ✅ Use the 8px spacing system consistently
- ✅ Apply hover states to interactive elements
- ✅ Use semantic color meanings (green for success, etc.)
- ✅ Maintain consistent border radius across similar components
- ✅ Use gradients sparingly for accent elements

### Don'ts
- ❌ Mix different spacing systems
- ❌ Use colors outside the defined palette
- ❌ Create inconsistent hover effects
- ❌ Ignore responsive design principles
- ❌ Overuse animations or transitions

## Component Library

### Available Components
1. **Sidebar** - Navigation with collapse functionality
2. **Header** - User data display with stats
3. **Footer** - Consistency tracking and app info
4. **ItemCard** - Food item display with actions
5. **MacroSummary** - Nutritional overview
6. **FilterBar** - Filtering and sorting controls
7. **AddItemModal** - Form for adding new items

### Component Naming Convention
- Use PascalCase for component names
- Use descriptive, action-oriented names
- Group related components in folders

---

*This design system is living documentation and should be updated as the application evolves.*