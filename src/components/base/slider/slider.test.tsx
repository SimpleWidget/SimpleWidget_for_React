import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SSlider from './slider';

const mockTrack = (width = 200) => {
  const track = document.querySelector('.sw-slider__track') as HTMLElement;
  track.getBoundingClientRect = () =>
    ({ left: 0, top: 0, width, height: 6, right: width, bottom: 6, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
  return track;
};

describe('SSlider', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the fill and the thumb at the right position', () => {
    const { container } = render(<SSlider value={25} />);

    expect((container.querySelector('.sw-slider__fill') as HTMLElement).style.width).toBe('25%');
    expect((container.querySelector('.sw-slider__thumb') as HTMLElement).style.left).toBe('25%');
  });

  it('moves the thumb when it is dragged', async () => {
    const onChange = vi.fn();
    render(<SSlider value={0} min={0} max={100} step={10} onChange={onChange} />);

    const track = mockTrack(200);
    await userEvent.pointer([
      { target: track, keys: '[MouseLeft>]', coords: { clientX: 100, clientY: 3 } },
      { target: track, keys: '[/MouseLeft]', coords: { clientX: 100, clientY: 3 } },
    ]);

    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenLastCalledWith(50);
  });

  it('snaps the value to the step', async () => {
    const onChange = vi.fn();
    render(<SSlider value={0} min={0} max={100} step={25} onChange={onChange} />);

    const track = mockTrack(200);
    await userEvent.pointer([
      { target: track, keys: '[MouseLeft>]', coords: { clientX: 55, clientY: 3 } },
      { target: track, keys: '[/MouseLeft]', coords: { clientX: 55, clientY: 3 } },
    ]);

    expect(onChange).toHaveBeenLastCalledWith(25);
  });

  it('does not move when it is disabled', async () => {
    const onChange = vi.fn();
    render(<SSlider value={0} disabled onChange={onChange} />);

    const track = mockTrack(200);
    await userEvent.pointer([
      { target: track, keys: '[MouseLeft>]', coords: { clientX: 100, clientY: 3 } },
      { target: track, keys: '[/MouseLeft]', coords: { clientX: 100, clientY: 3 } },
    ]);

    expect(onChange).not.toHaveBeenCalled();
  });

  it('renders a number input', () => {
    render(<SSlider value={10} showInput onChange={() => {}} />);
    expect(screen.getByRole('spinbutton')).toHaveValue(10);
  });
});
