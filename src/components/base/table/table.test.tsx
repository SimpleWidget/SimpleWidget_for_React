import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import STable from './table';

const data = [
  { name: 'Zhang', age: 25 },
  { name: 'Li', age: 30 },
];

const columns = [
  { key: 'name', title: 'Name' },
  { key: 'age', title: 'Age' },
];

describe('STable', () => {
  it('renders the headers and the rows', () => {
    render(<STable data={data} columns={columns} />);

    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Zhang')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
  });

  it('renders the empty placeholder', () => {
    render(<STable data={[]} columns={columns} />);
    expect(screen.getByText('暂无数据')).toBeInTheDocument();
  });

  it('renders a custom empty placeholder', () => {
    render(<STable data={[]} columns={columns} empty={<span>Nothing</span>} />);
    expect(screen.getByText('Nothing')).toBeInTheDocument();
  });

  it('renders the tfoot', () => {
    render(
      <STable
        data={data}
        columns={columns}
        tfoot={
          <tr>
            <td>Total</td>
          </tr>
        }
      />
    );

    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(document.querySelector('.sw-table__foot')).toBeInTheDocument();
  });

  it('renders a custom cell', () => {
    render(
      <STable
        data={data}
        columns={[
          {
            key: 'name',
            title: 'Name',
            render: (row) => <strong>{String(row.name)}</strong>,
          },
        ]}
      />
    );

    expect(screen.getByText('Zhang').tagName).toBe('STRONG');
  });

  it('selects a row and reports the selection', async () => {
    const onSelect = vi.fn();
    render(<STable data={data} columns={columns} select onSelect={onSelect} />);

    const checkboxes = screen.getAllByRole('checkbox') as HTMLInputElement[];
    await userEvent.click(checkboxes[1]);

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect((onSelect.mock.calls[0][0] as unknown[]).length).toBe(1);
  });

  it('fires onRowClick', async () => {
    const onRowClick = vi.fn();
    render(<STable data={data} columns={columns} onRowClick={onRowClick} />);

    await userEvent.click(screen.getByText('Li'));
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it('renders the row numbers', () => {
    render(<STable data={data} columns={columns} num />);
    expect(document.querySelector('.sw-table__td--num')).toHaveTextContent('1');
  });
});
