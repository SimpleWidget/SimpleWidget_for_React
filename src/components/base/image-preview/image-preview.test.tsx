import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SImagePreview from './image-preview';

describe('SImagePreview', () => {
  it('renders nothing without a source', () => {
    const { container } = render(<SImagePreview />);
    expect(container.querySelector('.sw-image-preview')).toBeNull();
  });

  it('opens the preview when the image is clicked', async () => {
    const { container } = render(<SImagePreview src="https://example.com/a.png" />);

    expect(container.querySelector('.sw-image-preview__mask')).toBeNull();

    await userEvent.click(container.querySelector('.sw-image-preview img')!);
    expect(container.querySelector('.sw-image-preview__mask')).toBeInTheDocument();
  });

  it('closes the preview', async () => {
    const { container } = render(<SImagePreview src="https://example.com/a.png" />);

    await userEvent.click(container.querySelector('.sw-image-preview img')!);
    await userEvent.click(container.querySelector('.sw-image-preview__close')!);

    expect(container.querySelector('.sw-image-preview__mask')).toBeNull();
  });
});
