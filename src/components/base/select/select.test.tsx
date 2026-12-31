import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SSelect from './select';
import SOption from '../option/option';

describe('SSelect', () => {
  it('renders the placeholder when nothing is selected', () => {
    render(
      <SSelect value="" placeholder="Pick one">
        <SOption value="1" label="One" />
      </SSelect>
    );

    expect(screen.getByText('Pick one')).toBeInTheDocument();
  });

  it('opens the dropdown and reports the visibility change', async () => {
    const onVisibleChange = vi.fn();
    render(
      <SSelect value="" onVisibleChange={onVisibleChange}>
        <SOption value="1" label="One" />
      </SSelect>
    );

    await userEvent.click(screen.getByText('请选择'));
    expect(onVisibleChange).toHaveBeenCalledWith(true);
    expect(screen.getByText('One')).toBeInTheDocument();
  });

  it('selects an option and closes the dropdown', async () => {
    const onChange = vi.fn();
    render(
      <SSelect value="" onChange={onChange}>
        <SOption value="1" label="One" />
        <SOption value="2" label="Two" />
      </SSelect>
    );

    await userEvent.click(screen.getByText('请选择'));
    await userEvent.click(screen.getByText('Two'));

    expect(onChange).toHaveBeenCalledWith('2');
    expect(screen.queryByText('One')).not.toBeInTheDocument();
  });

  it('does not select a disabled option', async () => {
    const onChange = vi.fn();
    render(
      <SSelect value="" onChange={onChange}>
        <SOption value="1" label="One" disabled />
      </SSelect>
    );

    await userEvent.click(screen.getByText('请选择'));
    await userEvent.click(screen.getByText('One'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('clears the value', async () => {
    const onClear = vi.fn();
    const onChange = vi.fn();
    render(
      <SSelect value="1" clearable onClear={onClear} onChange={onChange}>
        <SOption value="1" label="One" />
      </SSelect>
    );

    await userEvent.click(document.querySelector('.sw-select__clear')!);
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('');
  });

  it('filters the options when it is filterable', async () => {
    render(
      <SSelect value="" filterable>
        <SOption value="1" label="Apple" />
        <SOption value="2" label="Banana" />
      </SSelect>
    );

    await userEvent.click(screen.getByText('请选择'));
    const filter = document.querySelector('.sw-select__filter') as HTMLInputElement;
    expect(filter).toBeInTheDocument();

    await userEvent.type(filter, 'app');
    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.queryByText('Banana')).not.toBeInTheDocument();
  });

  it('renders the prefix', () => {
    render(
      <SSelect value="" prefix={<span>prefix</span>}>
        <SOption value="1" label="One" />
      </SSelect>
    );

    expect(screen.getByText('prefix')).toBeInTheDocument();
  });

  it('does not open when it is disabled', async () => {
    const onVisibleChange = vi.fn();
    render(
      <SSelect value="" disabled onVisibleChange={onVisibleChange}>
        <SOption value="1" label="One" />
      </SSelect>
    );

    await userEvent.click(screen.getByText('请选择'));
    expect(onVisibleChange).not.toHaveBeenCalled();
  });

  it('fires onFocus and onBlur', async () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    render(
      <SSelect value="" onFocus={onFocus} onBlur={onBlur}>
        <SOption value="1" label="One" />
      </SSelect>
    );

    const wrapper = document.querySelector('.sw-select__wrapper') as HTMLElement;
    await userEvent.click(wrapper);
    expect(onFocus).toHaveBeenCalledTimes(1);

    await userEvent.tab();
    expect(onBlur).toHaveBeenCalledTimes(1);
  });
});
