import React, { useState, useEffect, useMemo } from 'react';
import {
  TreeContext,
  getNodeKey,
  type TreeNodeData,
} from './tree-context';
import '../../../theme/tree.scss';

export { TreeContext };
export type { TreeContextType, TreeNodeData } from './tree-context';

export interface TreeProps {
  /** The nodes rendered by the tree. */
  data?: TreeNodeData[];
  /** Renders a checkbox in front of every node. */
  showCheckbox?: boolean;
  /** Expands every node on the first render. */
  defaultExpandAll?: boolean;
  /** The keys of the checked nodes. */
  defaultCheckedKeys?: string[];
  onSelect?: (node: TreeNodeData) => void;
  onCheck?: (keys: string[], node: TreeNodeData) => void;
  children?: React.ReactNode;
}

const collectKeys = (nodes: TreeNodeData[]): string[] =>
  nodes.flatMap((node) => [getNodeKey(node), ...collectKeys(node.children ?? [])]);

/**
 * Tree — renders a hierarchy of nodes.
 *
 * Both the data driven nodes and the `STreeNode` children share the same
 * expansion scheme: the key of a node is `key ?? label`.
 */
export const STree: React.FC<TreeProps> = ({
  data = [],
  showCheckbox = false,
  defaultExpandAll = false,
  defaultCheckedKeys = [],
  onSelect,
  onCheck,
  children,
}) => {
  const [expandedKeys, setExpandedKeys] = useState<string[]>(() =>
    defaultExpandAll ? collectKeys(data) : []
  );
  const [checkedKeys, setCheckedKeys] = useState<string[]>(defaultCheckedKeys);

  useEffect(() => {
    setExpandedKeys(defaultExpandAll ? collectKeys(data) : []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultExpandAll, data]);

  const toggleExpand = (key: string) => {
    setExpandedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleSelect = (node: TreeNodeData) => {
    onSelect?.(node);
  };

  const handleCheck = (key: string, checked: boolean) => {
    setCheckedKeys((prev) => {
      const next = checked
        ? prev.includes(key)
          ? prev
          : [...prev, key]
        : prev.filter((k) => k !== key);
      onCheck?.(next, { label: key, key });
      return next;
    });
  };

  const contextValue = useMemo(
    () => ({ showCheckbox, expandedKeys, checkedKeys, toggleExpand, handleSelect, handleCheck }),
    [showCheckbox, expandedKeys, checkedKeys, onSelect, onCheck]
  );

  const renderDataNode = (node: TreeNodeData): React.ReactNode => {
    const nodeKey = getNodeKey(node);
    const hasChildren = !!node.children && node.children.length > 0;
    const isExpanded = expandedKeys.includes(nodeKey);
    const isChecked = checkedKeys.includes(nodeKey);

    return (
      <div className="sw-tree__node" key={nodeKey}>
        <div
          className={`sw-tree__node-content ${node.disabled ? 'sw-tree__node-content--disabled' : ''}`}
          onClick={() => {
            if (!node.disabled) handleSelect(node);
          }}
        >
          {hasChildren && (
            <span
              className={`sw-tree__arrow ${isExpanded ? 'sw-tree__arrow--expanded' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                toggleExpand(nodeKey);
              }}
            >
              ▶
            </span>
          )}
          {showCheckbox && (
            <input
              type="checkbox"
              className="sw-tree__checkbox"
              checked={isChecked}
              disabled={node.disabled}
              onChange={(e) => {
                e.stopPropagation();
                if (node.disabled) return;
                handleCheck(nodeKey, e.target.checked);
              }}
            />
          )}
          <span className="sw-tree__label">{node.label}</span>
        </div>
        {hasChildren && isExpanded && (
          <div className="sw-tree__children">
            {node.children!.map((child) => renderDataNode(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <TreeContext.Provider value={contextValue}>
      <div className="sw-tree" role="tree">
        {data.map((node) => renderDataNode(node))}
        {children}
      </div>
    </TreeContext.Provider>
  );
};

export default STree;
