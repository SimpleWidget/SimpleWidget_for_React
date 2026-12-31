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
    // The payload is the node and whether it is now checked.
    expect(onCheck.mock.calls[0][0]).toMatchObject({ label: 'Root' });
    expect(onCheck.mock.calls[0][1]).toBe(true);
  });

  it('checks the descendants of a node', async () => {
    const onCheckedKeysChange = vi.fn();
    render(
      <STree
        data={data}
        showCheckbox
        defaultExpandedKeys={['root']}
        onCheckedKeysChange={onCheckedKeysChange}
      />
    );

    const checkbox = screen.getAllByRole('checkbox')[0] as HTMLInputElement;
    await userEvent.click(checkbox);

    expect(onCheckedKeysChange).toHaveBeenCalledTimes(1);
    // The root and its child.
    expect(onCheckedKeysChange.mock.calls[0][0].sort()).toEqual(['child', 'root']);
  });

  it('reports the checked keys when a node is unchecked', async () => {
    const onCheckedKeysChange = vi.fn();
    render(
      <STree
        data={data}
        showCheckbox
        defaultExpandedKeys={['root']}
        defaultCheckedKeys={['root', 'child']}
        onCheckedKeysChange={onCheckedKeysChange}
      />
    );

    const checkboxes = screen.getAllByRole('checkbox');
    await userEvent.click(checkboxes[0]);

    expect(onCheckedKeysChange.mock.calls[0][0]).toEqual([]);
  });

  it('fires onToggle with the key and whether the node is expanded', async () => {
    const onToggle = vi.fn();
    render(<STree data={data} onToggle={onToggle} />);

    await userEvent.click(document.querySelector('.sw-tree__arrow')!);

    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onToggle.mock.calls[0][0]).toBe('root');
    expect(onToggle.mock.calls[0][1]).toBe(true);
  });

  it('fires onExpandedKeysChange', async () => {
    const onExpandedKeysChange = vi.fn();
    render(<STree data={data} onExpandedKeysChange={onExpandedKeysChange} />);

    await userEvent.click(document.querySelector('.sw-tree__arrow')!);

    expect(onExpandedKeysChange).toHaveBeenCalledTimes(1);
    expect(onExpandedKeysChange.mock.calls[0][0]).toEqual(['root']);
  });

  it('lets the controlled expandedKeys prop win', async () => {
    const onExpandedKeysChange = vi.fn();
    render(
      <STree
        data={data}
        expandedKeys={[]}
        onExpandedKeysChange={onExpandedKeysChange}
      />
    );

    await userEvent.click(document.querySelector('.sw-tree__arrow')!);

    // The prop did not change, so the node stays collapsed.
    expect(screen.queryByText('Child')).not.toBeInTheDocument();
    expect(onExpandedKeysChange).toHaveBeenCalledWith(['root']);
  });

  it('lets the controlled checkedKeys prop win', async () => {
    const onCheck = vi.fn();
    render(<STree data={data} showCheckbox checkedKeys={[]} onCheck={onCheck} />);

    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
    await userEvent.click(checkbox);

    // The prop did not change, so the node stays unchecked.
    expect(checkbox.checked).toBe(false);
    expect(onCheck).toHaveBeenCalledTimes(1);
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
