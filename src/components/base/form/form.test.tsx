import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SForm from './form';
import SFormItem from '../form-item/form-item';
import SInput from '../input/input';

describe('SForm', () => {
  it('renders the label of every item', () => {
    render(
      <SForm>
        <SFormItem label="Name">
          <SInput value="" onChange={() => {}} />
        </SFormItem>
      </SForm>
    );

    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(document.querySelector('.sw-form')).toBeInTheDocument();
    expect(document.querySelector('.sw-form__item')).toBeInTheDocument();
  });

  it('applies the label width', () => {
    render(
      <SForm labelWidth={120}>
        <SFormItem label="Name">
          <SInput value="" onChange={() => {}} />
        </SFormItem>
      </SForm>
    );

    const label = document.querySelector('.sw-form__item-label') as HTMLElement;
    expect(label.style.width).toBe('120px');
  });

  it('applies the label position', () => {
    render(
      <SForm labelPosition="top">
        <SFormItem label="Name">
          <SInput value="" onChange={() => {}} />
        </SFormItem>
      </SForm>
    );

    expect(document.querySelector('.sw-form')).toHaveClass('sw-form--label-top');
  });

  it('fires onSubmit', async () => {
    const onSubmit = vi.fn();
    render(
      <SForm model={{ name: 'Coan' }} onSubmit={onSubmit}>
        <SFormItem label="Name">
          <SInput value="" onChange={() => {}} />
        </SFormItem>
        <button type="submit">submit</button>
      </SForm>
    );

    await userEvent.click(screen.getByRole('button', { name: 'submit' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toEqual({ name: 'Coan' });
  });
});
