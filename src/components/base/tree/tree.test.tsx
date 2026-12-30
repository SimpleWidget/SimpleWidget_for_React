import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import STree from './tree';
import STreeNode from '../tree-node/tree-node';

const data = [
  {
    label: 'Root',
    key: 'root',
    children: [{ label: 'Child', key: 'child' }],
  },
];

describe('STree', () => {
  it('renders the nodes', () => {
    render(<STree data={data} />);

    expect(screen.getByText('Root')).toBeInTheDocument();
  });

  it('expands and collapses a node', async () => {
    render(<STree data={data} />);

    expect(screen.queryByText('Child')).not.toBeInTheDocument();

    await userEvent.click(document.querySelector('.sw-tree__arrow')!);
    expect(screen.getByText('Child')).toBeInTheDocument();

    await userEvent.click(document.querySelector('.sw-tree__arrow')!);
    expect(screen.queryByText('Child')).not.toBeInTheDocument();
  });

  it('expands every node with defaultExpandAll', () => {
    render(<STree data={data} defaultExpandAll />);
    expect(screen.getByText('Child')).toBeInTheDocument();
  });

  it('fires onSelect', async () => {
    const onSelect = vi.fn();
    render(<STree data={data} onSelect={onSelect} />);

    await userEvent.click(screen.getByText('Root'));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][0]).toMatchObject({ label: 'Root' });
  });

  it('renders a real checkbox and reports the checked keys', async () => {
    const onCheck = vi.fn();
    render(<STree data={data} showCheckbox onCheck={onCheck} />);

    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
    expect(checkbox.tagName).toBe('INPUT');

    await userEvent.click(checkbox);
    expect(onCheck).toHaveBeenCalledTimes(1);
    expect(onCheck.mock.calls[0][0]).toEqual(['root']);
  });

  it('does not select a disabled node', async () => {
    const onSelect = vi.fn();
    render(<STree data={[{ label: 'Root', disabled: true }]} onSelect={onSelect} />);

    await userEvent.click(screen.getByText('Root'));
    expect(onSelect).not.toHaveBeenCalled();
  });
});

describe('STreeNode', () => {
  it('expands and collapses the nested nodes', async () => {
    render(
      <STree>
        <STreeNode label="Root">
          <STreeNode label="Child" />
        </STreeNode>
      </STree>
    );

    expect(screen.queryByText('Child')).not.toBeInTheDocument();

    await userEvent.click(document.querySelector('.sw-tree__arrow')!);
    expect(screen.getByText('Child')).toBeInTheDocument();
  });

  it('does not render an arrow when it has no children', () => {
    render(
      <STree>
        <STreeNode label="Leaf" />
      </STree>
    );

    expect(document.querySelector('.sw-tree__arrow')).toBeNull();
  });
});
