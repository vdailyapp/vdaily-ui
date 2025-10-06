# Button Component Improvements

## Overview

The Button component has been significantly enhanced to improve UI/UX and increase reusability. All changes are **backward compatible** - existing Button usage continues to work without modifications.

![Button Improvements](./button-improvements.png)

## What's New

### 🎨 New Variants

#### Outline Variant
Border-only button with transparent background - perfect for secondary actions:
```tsx
<Button variant="outline">Click me</Button>
```

#### Link Variant
Text-only button with underline hover effect - ideal for inline actions:
```tsx
<Button variant="link">Learn more</Button>
```

### 📏 Icon Size Variant

New `icon` size creates perfect square buttons for icon-only use cases:
```tsx
<Button size="icon">
  <PlusIcon className="h-5 w-5" />
</Button>
```

### 🔘 Border Radius Control

New `rounded` prop provides complete control over button shape:
```tsx
<Button rounded="none">Sharp corners</Button>
<Button rounded="md">Slightly rounded</Button>
<Button rounded="2xl">Default - very rounded</Button>
<Button rounded="full">Pill shape</Button>
```

Options: `none`, `sm`, `md`, `lg`, `xl`, `2xl` (default), `full`

### 🔗 Composition Pattern (asChild)

The `asChild` prop enables the composition pattern, allowing Button to wrap other elements like links:
```tsx
<Button asChild>
  <Link to="/dashboard">Go to Dashboard</Link>
</Button>
```

This is especially useful for:
- Wrapping `next/link` or `react-router` Link components
- Creating custom button components
- Integrating with UI libraries that require specific element types

## Improvements

### Better Icon Spacing
- **Before**: Manual margin calculations (`mr-2`, `ml-2`) required for each icon
- **After**: Uses CSS `gap` utilities for automatic, consistent spacing
- **Result**: Cleaner code, perfect spacing in all configurations

### Enhanced Loading State
- Spinner properly centers and scales based on button size
- Icon-only buttons show appropriately sized spinner (5x5 vs 4x4)
- Content properly hides during loading state

### Improved Focus States
- Added `focus-visible:ring-2` for keyboard navigation
- Variant-specific ring colors for better visual feedback
- Proper focus-visible support (only shows on keyboard focus, not mouse clicks)

### Active State Animation
- Subtle scale effect (`active:scale-[0.98]`) on button press
- Provides tactile feedback for better UX
- Uses `transition-all` for smooth animations

### Better Transitions
- Changed from `transition-colors` to `transition-all`
- Smoother hover and active state changes
- Better overall feel

### Enhanced Accessibility
- Proper `aria-busy` state during loading
- `aria-disabled` for disabled state
- `aria-hidden` on decorative icons
- Better keyboard navigation support

## Complete Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger' \| 'success' \| 'outline' \| 'link'` | `'primary'` | Visual style of the button |
| `size` | `'sm' \| 'md' \| 'lg' \| 'icon'` | `'md'` | Button size |
| `rounded` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| 'full'` | `'2xl'` | Border radius style |
| `loading` | `boolean` | `false` | Show loading spinner |
| `disabled` | `boolean` | `false` | Disable button interaction |
| `fullWidth` | `boolean` | `false` | Stretch to full width |
| `startIcon` | `ReactNode` | - | Icon before button text |
| `endIcon` | `ReactNode` | - | Icon after button text |
| `asChild` | `boolean` | `false` | Render as child element |
| `title` | `string` | - | Alternative to children |
| `className` | `string` | - | Additional CSS classes |

Plus all standard HTML button attributes (`onClick`, `type`, etc.)

## Usage Examples

### All Variants
```tsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
<Button variant="success">Success</Button>
<Button variant="outline">Outline</Button>
<Button variant="link">Link</Button>
```

### Icon Buttons
```tsx
<Button size="icon">
  <PlusIcon className="h-5 w-5" />
</Button>

<Button size="icon" variant="outline">
  <SettingsIcon className="h-5 w-5" />
</Button>
```

### Buttons with Icons and Text
```tsx
<Button startIcon={<CheckIcon className="h-4 w-4" />}>
  Save Changes
</Button>

<Button endIcon={<ArrowRightIcon className="h-4 w-4" />}>
  Next Step
</Button>

<Button 
  startIcon={<DownloadIcon className="h-4 w-4" />}
  endIcon={<ExternalLinkIcon className="h-4 w-4" />}
>
  Download PDF
</Button>
```

### Loading States
```tsx
<Button loading>Processing...</Button>
<Button loading size="icon">
  <SaveIcon />
</Button>
```

### Different Shapes
```tsx
<Button rounded="none">Sharp</Button>
<Button rounded="md">Subtle</Button>
<Button rounded="full">Pill</Button>
```

### Composition Pattern
```tsx
import { Link } from 'react-router-dom';

<Button asChild>
  <Link to="/profile">View Profile</Link>
</Button>

// With Next.js
import Link from 'next/link';

<Button asChild>
  <Link href="/dashboard">Dashboard</Link>
</Button>
```

## Theme Customization

Updated theme configuration includes all new variants with enhanced styling:

```tsx
// packages/ui/src/components/theme/index.tsx
Button: {
  default: {
    className: 'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]',
  },
  variant: {
    outline: {
      className: 'border-2 border-gray-300 bg-transparent hover:bg-gray-50 text-gray-800 focus-visible:ring-gray-300',
    },
    link: {
      className: 'bg-transparent hover:underline text-blue-600 hover:text-blue-700 focus-visible:ring-blue-600 underline-offset-4',
    },
    // ... other variants
  },
}
```

## Migration Guide

### No Breaking Changes
All existing Button usage continues to work:
```tsx
// These all work exactly as before
<Button>Click me</Button>
<Button variant="primary">Primary</Button>
<Button size="lg" loading>Loading</Button>
```

### Opt-in to New Features
```tsx
// Add new variants
<Button variant="outline">New outline style</Button>
<Button variant="link">New link style</Button>

// Use icon size
<Button size="icon"><PlusIcon /></Button>

// Customize rounding
<Button rounded="full">Pill button</Button>

// Use composition
<Button asChild><Link to="/home">Home</Link></Button>
```

## Size Changes

Minor adjustments to sizing for better consistency:

| Size | Before | After | Change |
|------|--------|-------|--------|
| `sm` | `h-8 px-2` | `h-8 px-3 py-1 gap-1.5` | +1px padding, added gap |
| `md` | `h-10 px-3` | `h-10 px-4 py-2 gap-2` | +1px padding, added gap |
| `lg` | `h-12 px-4` | `h-12 px-6 py-3 gap-2.5` | +2px padding, added gap |
| `icon` | - | `h-10 w-10 p-0` | New size |

The increased padding provides better visual balance and the gap ensures proper icon spacing.

## Testing

All changes have been tested with:
- Storybook stories updated with new examples
- Build passes successfully
- Type checking passes
- Backward compatibility verified

## Visual Examples

See `button-improvements.png` for a comprehensive visual showcase of all improvements.

## Summary

This update transforms the Button component into a more versatile and polished UI element:
- ✅ 7 variants (was 5)
- ✅ 4 sizes including icon-only (was 3)
- ✅ Customizable border radius
- ✅ Composition pattern support
- ✅ Better icon spacing
- ✅ Enhanced accessibility
- ✅ Improved animations
- ✅ 100% backward compatible

The Button component is now on par with modern design systems like shadcn/ui and Radix UI, while maintaining the VDaily theme and style.
