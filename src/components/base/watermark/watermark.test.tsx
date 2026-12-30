import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import SWatermark from './watermark';

describe('SWatermark', () => {
  it('renders its children', () => {
    render(<SWatermark text="Internal">content</SWatermark>);

    expect(screen.getByText('content')).toBeInTheDocument();
    expect(document.querySelector('.sw-watermark')).toBeInTheDocument();
  });

  it('renders the canvas background', () => {
    const { container } = render(<SWatermark text="Internal">content</SWatermark>);

    const element = container.querySelector('.sw-watermark') as HTMLElement;
    expect(element).toBeInTheDocument();
  });
});
