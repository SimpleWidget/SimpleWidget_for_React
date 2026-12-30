import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SDialog from './dialog';

describe('SDialog', () => {
  it('renders nothing when it is not visible', () => {
    const { container } = render(<SDialog visible={false}>content</SDialog>);
    expect(container.querySelector('.sw-dialog')).toBeNull();
  });

  it('renders the title and the body', () => {
    render(
      <SDialog visible title="Title">
        <p>body</p>
      </SDialog>
    );

    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('body')).toBeInTheDocument();
  });

  it('closes when the mask is clicked', async () => {
    const onClose = vi.fn();
    render(
      <SDialog visible onClose={onClose}>
        content
      </SDialog>
    );

    await userEvent.click(document.querySelector('.sw-dialog__mask')!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not close when maskClose is false', async () => {
    const onClose = vi.fn();
    render(
      <SDialog visible maskClose={false} onClose={onClose}>
        content
      </SDialog>
    );

    await userEvent.click(document.querySelector('.sw-dialog__mask')!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes when the close icon is clicked', async () => {
    const onClose = vi.fn();
    render(
      <SDialog visible onClose={onClose}>
        content
      </SDialog>
    );

    await userEvent.click(document.querySelector('.sw-dialog__close')!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders the header and footer slots', () => {
    render(
      <SDialog
        visible
        headerBefore={<span>before</span>}
        headerAfter={<span>after</span>}
        footer={<span>footer</span>}
      >
        content
      </SDialog>
    );

    expect(screen.getByText('before')).toBeInTheDocument();
    expect(screen.getByText('after')).toBeInTheDocument();
    expect(screen.getByText('footer')).toBeInTheDocument();
  });

  it('renders the dialog in the body when appendToBody is set', () => {
    render(
      <SDialog visible appendToBody>
        content
      </SDialog>
    );

    expect(document.body.querySelector('.sw-dialog')).toBeInTheDocument();
  });
});
