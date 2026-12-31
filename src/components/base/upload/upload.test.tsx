import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SUpload from './upload';

const createFile = (name: string) => new File(['content'], name, { type: 'image/png' });

const selectFiles = (input: HTMLInputElement, files: File[]) => {
  fireEvent.change(input, { target: { files } });
};

describe('SUpload', () => {
  it('fires onChange with the selected files', () => {
    const onChange = vi.fn();
    const { container } = render(<SUpload onChange={onChange} />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    selectFiles(input, [createFile('a.png')]);

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].length).toBe(1);
  });

  it('fires onChange with an array of File objects', () => {
    const onChange = vi.fn();
    const { container } = render(<SUpload onChange={onChange} />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    selectFiles(input, [createFile('a.png'), createFile('b.png')]);

    const files = onChange.mock.calls[0][0];
    expect(Array.isArray(files)).toBe(true);
    expect(files.every((f: unknown) => f instanceof File)).toBe(true);
  });

  it('fires onExceed with the rejected files and the limit', () => {
    const onExceed = vi.fn();
    const { container } = render(<SUpload limit={1} onExceed={onExceed} />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    selectFiles(input, [createFile('a.png'), createFile('b.png')]);

    expect(onExceed).toHaveBeenCalledTimes(1);
    const [files, limit] = onExceed.mock.calls[0];
    expect(Array.isArray(files)).toBe(true);
    expect(files).toHaveLength(2);
    expect(limit).toBe(1);
  });

  it('fires onRemove with the url of the removed file and its index', async () => {
    const onRemove = vi.fn();
    const { container } = render(<SUpload onRemove={onRemove} />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    selectFiles(input, [createFile('a.png'), createFile('b.png')]);

    const items = container.querySelectorAll('.sw-upload__item');
    const remove = items[1].querySelector('.sw-upload__remove') as HTMLElement;
    await userEvent.click(remove);

    expect(onRemove).toHaveBeenCalledTimes(1);
    const [target, index] = onRemove.mock.calls[0];
    expect(typeof target).toBe('string');
    expect(target).toMatch(/^blob:/);
    expect(index).toBe(1);
  });

  it('renders a preview for every file', () => {
    const { container } = render(<SUpload />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    selectFiles(input, [createFile('a.png'), createFile('b.png')]);

    expect(container.querySelectorAll('.sw-upload__item')).toHaveLength(2);
  });

  it('rejects the files that exceed the limit', () => {
    const onChange = vi.fn();
    const onExceed = vi.fn();
    const { container } = render(
      <SUpload limit={1} onChange={onChange} onExceed={onExceed} />
    );

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    selectFiles(input, [createFile('a.png'), createFile('b.png')]);

    expect(onChange).not.toHaveBeenCalled();
    expect(onExceed).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.sw-upload__message')).toHaveTextContent(
      '最多只能上传 1 个文件'
    );
    expect(container.querySelectorAll('.sw-upload__item')).toHaveLength(0);
  });

  it('revokes the object url when a file is removed', async () => {
    const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL');
    const { container } = render(<SUpload />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    selectFiles(input, [createFile('a.png')]);

    await userEvent.click(container.querySelector('.sw-upload__remove')!);

    expect(revokeObjectURL).toHaveBeenCalled();
    expect(container.querySelectorAll('.sw-upload__item')).toHaveLength(0);
  });

  it('revokes the object urls when it unmounts', () => {
    const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL');
    const { container, unmount } = render(<SUpload />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    selectFiles(input, [createFile('a.png')]);

    unmount();

    expect(revokeObjectURL).toHaveBeenCalled();
  });

  it('renders the trigger', () => {
    render(<SUpload />);
    expect(screen.getByText('点击上传')).toBeInTheDocument();
  });
});
