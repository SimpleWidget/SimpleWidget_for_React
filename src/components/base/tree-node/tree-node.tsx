import React, { type ReactNode } from 'react';
import { useTreeContext, type TreeNodeData } from '../tree/tree-context';

export interface TreeNodeProps {
  /** The text of the node. Doubles as the expansion key unless `key` is set. */
  label: string;
  /** Unique key used for expansion / checking. Defaults to `label`. */
  key?: string;
  disabled?: boolean;
  children?: ReactNode;
}

/**
 * TreeNode — a single node of a `STree`.
 *
 * The expansion state lives in the tree context and is keyed by
 * `key ?? label`, exactly like the data driven nodes rendered by `STree`.
 */
export const STreeNode: React.FC<TreeNodeProps> = ({
  label,
  key,
  disabled = false,
  children,
}) => {
  const { showCheckbox, expandedKeys, checkedKeys, toggleExpand, handleSelect, handleCheck } =
    useTreeContext();

  const nodeKey = key ?? label;
  const hasChildren = React.Children.count(children) > 0;
  const isExpanded = expandedKeys.includes(nodeKey);
  const isChecked = checkedKeys.includes(nodeKey);

  const handleClick = () => {
    if (!disabled) {
      handleSelect({ label, key: nodeKey, disabled });
    }
  };

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleExpand(nodeKey);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (disabled) return;
    handleCheck({ label, key: nodeKey, disabled }, e.target.checked);
  };

  return (
    <div className="sw-tree__node">
      <div
        className={`sw-tree__node-content ${disabled ? 'sw-tree__node-content--disabled' : ''}`}
        onClick={handleClick}
      >
        {hasChildren && (
          <span
            className={`sw-tree__arrow ${isExpanded ? 'sw-tree__arrow--expanded' : ''}`}
            onClick={handleToggle}
          >
            ▶
          </span>
        )}
        {showCheckbox && (
          <input
            type="checkbox"
            className="sw-tree__checkbox"
            checked={isChecked}
            disabled={disabled}
            onChange={handleCheckboxChange}
          />
        )}
        <span className="sw-tree__label">{label}</span>
      </div>
      {hasChildren && isExpanded && (
        <div className="sw-tree__children">{children}</div>
      )}
    </div>
  );
};

export type { TreeNodeData };
export default STreeNode;
