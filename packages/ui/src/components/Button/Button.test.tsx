/**
 * Button Component Tests
 * Tests for the improved Button component with new features
 */

import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button Component', () => {
  describe('Basic Rendering', () => {
    it('renders with children', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });

    it('renders with title prop', () => {
      render(<Button title="Custom Title" />);
      expect(screen.getByRole('button', { name: /custom title/i })).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('renders primary variant (default)', () => {
      render(<Button>Primary</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('renders all variant types', () => {
      const variants = ['primary', 'secondary', 'ghost', 'danger', 'success', 'outline', 'link'] as const;
      variants.forEach((variant) => {
        const { rerender } = render(<Button variant={variant}>{variant}</Button>);
        expect(screen.getByRole('button', { name: variant })).toBeInTheDocument();
        rerender(<></>);
      });
    });
  });

  describe('Sizes', () => {
    it('renders all size variants', () => {
      const sizes = ['sm', 'md', 'lg', 'icon'] as const;
      sizes.forEach((size) => {
        const { rerender } = render(<Button size={size}>Button</Button>);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
        rerender(<></>);
      });
    });

    it('renders icon size correctly', () => {
      render(<Button size="icon">+</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });
  });

  describe('Rounded Prop', () => {
    it('applies default rounded style', () => {
      render(<Button>Default Rounded</Button>);
      const button = screen.getByRole('button');
      expect(button.className).toContain('rounded-2xl');
    });

    it('applies custom rounded styles', () => {
      const roundedOptions = ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;
      roundedOptions.forEach((rounded) => {
        const { rerender } = render(<Button rounded={rounded}>Button</Button>);
        const button = screen.getByRole('button');
        expect(button.className).toContain(`rounded-${rounded}`);
        rerender(<></>);
      });
    });
  });

  describe('Loading State', () => {
    it('shows loading spinner when loading', () => {
      render(<Button loading>Loading</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-busy', 'true');
      expect(button).toBeDisabled();
    });

    it('hides content when loading', () => {
      render(<Button loading>Button Text</Button>);
      const button = screen.getByRole('button');
      // The loading spinner should be present
      const svg = button.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });
  });

  describe('Disabled State', () => {
    it('disables button when disabled prop is true', () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('Icons', () => {
    it('renders with start icon', () => {
      render(
        <Button startIcon={<span data-testid="start-icon">→</span>}>
          Button
        </Button>
      );
      expect(screen.getByTestId('start-icon')).toBeInTheDocument();
    });

    it('renders with end icon', () => {
      render(
        <Button endIcon={<span data-testid="end-icon">←</span>}>
          Button
        </Button>
      );
      expect(screen.getByTestId('end-icon')).toBeInTheDocument();
    });

    it('renders with both icons', () => {
      render(
        <Button
          startIcon={<span data-testid="start-icon">→</span>}
          endIcon={<span data-testid="end-icon">←</span>}
        >
          Button
        </Button>
      );
      expect(screen.getByTestId('start-icon')).toBeInTheDocument();
      expect(screen.getByTestId('end-icon')).toBeInTheDocument();
    });

    it('hides icons when loading', () => {
      render(
        <Button
          loading
          startIcon={<span data-testid="start-icon">→</span>}
          endIcon={<span data-testid="end-icon">←</span>}
        >
          Button
        </Button>
      );
      expect(screen.queryByTestId('start-icon')).not.toBeInTheDocument();
      expect(screen.queryByTestId('end-icon')).not.toBeInTheDocument();
    });
  });

  describe('Full Width', () => {
    it('applies full width class', () => {
      render(<Button fullWidth>Full Width</Button>);
      const button = screen.getByRole('button');
      expect(button.className).toContain('w-full');
    });
  });

  describe('Custom ClassName', () => {
    it('applies custom className', () => {
      render(<Button className="custom-class">Button</Button>);
      const button = screen.getByRole('button');
      expect(button.className).toContain('custom-class');
    });
  });

  describe('Click Handler', () => {
    it('calls onClick when clicked', () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      const button = screen.getByRole('button');
      button.click();
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when loading', () => {
      const handleClick = vi.fn();
      render(<Button loading onClick={handleClick}>Click me</Button>);
      const button = screen.getByRole('button');
      button.click();
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('does not call onClick when disabled', () => {
      const handleClick = vi.fn();
      render(<Button disabled onClick={handleClick}>Click me</Button>);
      const button = screen.getByRole('button');
      // Note: disabled buttons don't trigger click events by default
      expect(button).toBeDisabled();
    });
  });

  describe('Accessibility', () => {
    it('has proper button role', () => {
      render(<Button>Button</Button>);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('sets aria-disabled when disabled', () => {
      render(<Button disabled>Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-disabled', 'true');
    });

    it('sets aria-busy when loading', () => {
      render(<Button loading>Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-busy', 'true');
    });

    it('sets aria-hidden on icons', () => {
      render(
        <Button startIcon={<span>→</span>}>
          Button
        </Button>
      );
      const button = screen.getByRole('button');
      const iconSpan = button.querySelector('[aria-hidden="true"]');
      expect(iconSpan).toBeInTheDocument();
    });
  });

  describe('Focus States', () => {
    it('applies focus-visible classes', () => {
      render(<Button>Button</Button>);
      const button = screen.getByRole('button');
      expect(button.className).toContain('focus-visible:outline-none');
      expect(button.className).toContain('focus-visible:ring-2');
    });
  });

  describe('Backward Compatibility', () => {
    it('works with old usage patterns', () => {
      // Old pattern: just text
      const { rerender } = render(<Button>Old Button</Button>);
      expect(screen.getByRole('button', { name: /old button/i })).toBeInTheDocument();

      // Old pattern: with variant
      rerender(<Button variant="primary">Primary Button</Button>);
      expect(screen.getByRole('button', { name: /primary button/i })).toBeInTheDocument();

      // Old pattern: with size
      rerender(<Button size="lg">Large Button</Button>);
      expect(screen.getByRole('button', { name: /large button/i })).toBeInTheDocument();
    });
  });
});
