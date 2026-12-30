import { fireEvent, render, screen } from '@testing-library/react';

import { FormSchema, FormType } from '../Form';
import { MarkdownEditor, SwitchInput } from '.';

describe('Input', () => {
  it('toggles SwitchInput', () => {
    const onChange = vi.fn();
    render(<SwitchInput value={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('loads MarkdownEditor on demand', async () => {
    render(<MarkdownEditor value="# Title" />);
    expect(await screen.findByRole('heading', { name: 'Title' }, { timeout: 10000 })).toBeInTheDocument();
  });

  it('loads the code editor of a form on demand', async () => {
    const { container } = render(<FormSchema config={[{ name: 'code', type: FormType.Code } as any]} />);
    await vi.waitFor(() => expect(container.querySelector('[aria-busy="true"].w-full')).toBeNull(), 10000);
    expect(screen.getByText('Submit')).toBeInTheDocument();
  });
});
