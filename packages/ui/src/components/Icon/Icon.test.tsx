import { render, screen } from '@testing-library/react';

import { Icon } from '.';

describe('Icon', () => {
  it('loads the default set and renders the icon', async () => {
    const { container } = render(<Icon name="Home" fontSize={20} className="text-red-500" />);
    // The placeholder keeps the size while the set loads
    expect(container.querySelector('svg')).toHaveAttribute('width', '20');

    await vi.waitFor(() => expect(container.querySelector('svg.lucide')).toBeInTheDocument());
    expect(container.querySelector('svg')).toHaveAttribute('width', '20');
    expect(container.firstChild).toHaveClass('text-red-500');
  });

  it('reads the set from the name or from type', async () => {
    const { container } = render(
      <>
        <Icon name="FaHome:fa5" />
        <Icon name={'FaHome' as any} type="fa5" />
      </>,
    );
    await vi.waitFor(() => expect(container.querySelectorAll('svg path')).toHaveLength(2), 10000);
  });

  it('renders the fallback for unknown icons and sets', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <>
        <Icon name={'NotAnIcon' as any} fallback={<i>no icon</i>} />
        <Icon name={'Home:nope' as any} fallback={<i>no set</i>} />
      </>,
    );
    expect(await screen.findByText('no icon')).toBeInTheDocument();
    expect(screen.getByText('no set')).toBeInTheDocument();
    expect(error).toHaveBeenCalled();
    error.mockRestore();
  });
});
