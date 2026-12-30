import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import SInput from './input';

describe('SInput', () => {
  it('renders the value and the placeholder', () => {
    render(<SInput value="hello" placeholder="Type here" />);

    const input = screen.getByPlaceholderText('Type here') as HTMLInputElement;
    expect(input.value).toBe('hello');
    expect(input).toHaveClass('sw-input__inner');
  });

  it('fires onInput on every keystroke', async () => {
    const onInput = vi.fn();
    render(<SInput value="" onInput={onInput} />);

    await userEvent.type(screen.getByRole('textbox'), 'ab');
    expect(onInput).toHaveBeenCalledTimes(2);
    expect(onInput).toHaveBeenLastCalledWith('ab');
  });

  it('fires onChange when the value is committed', async () => {
    const onChange = vi.fn();
    render(<SInput value="" onChange={onChange} />);

    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'ab');
    expect(onChange).not.toHaveBeenCalled();

    await userEvent.tab();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('ab');
  });

  it('works as a controlled component', async () => {
    const Controlled = () => {
      const [value, setValue] = useState('');
      return <SInput value={value} onChange={setValue} />;
    };

    render(<Controlled />);
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'hi');
    await userEvent.tab();
    expect((input as HTMLInputElement).value).toBe('hi');
  });

  it('clears the value and notifies onClear', async () => {
    const onClear = vi.fn();
    const onChange = vi.fn();
    render(<SInput value="text" clear onClear={onClear} onChange={onChange} />);

    await userEvent.click(document.querySelector('.sw-input__clear-btn')!);
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('');
  });

  it('renders the before and after slots', () => {
    render(<SInput value="" before={<span>before</span>} after={<span>after</span>} />);

    expect(screen.getByText('before')).toBeInTheDocument();
    expect(screen.getByText('after')).toBeInTheDocument();
  });

  it('renders the search button and fires onSearch', async () => {
    const onSearch = vi.fn();
    render(<SInput value="query" search onSearch={onSearch} />);

    await userEvent.click(screen.getByRole('button', { name: '搜索' }));
    expect(onSearch).toHaveBeenCalledWith('query');
  });

  it('toggles the password visibility', async () => {
    render(<SInput value="secret" type="password" showPassword />);

    const input = document.querySelector('.sw-input__inner') as HTMLInputElement;
    expect(input.type).toBe('password');

    await userEvent.click(document.querySelector('.sw-input__password-btn')!);
    expect((document.querySelector('.sw-input__inner') as HTMLInputElement).type).toBe('text');
  });
});
