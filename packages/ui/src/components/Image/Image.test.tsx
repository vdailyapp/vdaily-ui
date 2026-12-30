import { fireEvent, render, screen } from '@testing-library/react';

import { Image } from '.';

describe('Image', () => {
  it('opens the preview on click and closes it again', async () => {
    render(<Image src="a.png" alt="A" isPreview />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByAltText('A'));
    const dialog = await screen.findByRole('dialog', {}, { timeout: 10000 });
    expect(dialog.querySelector('img')).toHaveAttribute('src', 'a.png');

    fireEvent.click(document.querySelector('.ant-modal-close')!);
    await vi.waitFor(() => expect(document.querySelector('.ant-zoom-leave, [style*="display: none"]')).toBeTruthy());
  });

  it('does not open a preview by default', () => {
    render(<Image src="a.png" alt="A" />);
    fireEvent.click(screen.getByAltText('A'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
