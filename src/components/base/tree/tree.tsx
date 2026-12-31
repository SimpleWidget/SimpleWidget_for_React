import React, { useState, useMemo, useCallback } from 'react';
import {
  TreeContext,
  getNodeKey,
  collectNodeKeys,
  collectExpandableKeys,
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
  /** The keys of the checked nodes — controlled. */
  checkedKeys?: string[];
  /** The keys of the initially checked nodes — uncontrolled. */
  defaultCheckedKeys?: string[];
  /** The keys of the expanded nodes — controlled. */
  expandedKeys?: string[];
  /** The keys of the initially expanded nodes — uncontrolled. */
  defaultExpandedKeys?: string[];
  /** Fired when a node is clicked. */
  onSelect?: (node: TreeNodeData) => void;
  /** Fired when a checkbox is toggled. */
  onCheck?: (node: TreeNodeData, checked: boolean) => void;
  /** Fired when a node is expanded or collapsed. */
  onToggle?: (key: string, expanded: boolean) => void;
  /** Fired when the checked keys change. */
  onCheckedKeysChange?: (keys: string[]) => void;
  /** Fired when the expanded keys change. */
  onExpandedKeysChange?: (keys: string[]) => void;
  children?: React.ReactNode;
}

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
  checkedKeys,
  defaultCheckedKeys = [],
  expandedKeys,
  defaultExpandedKeys = [],
  onSelect,
  onCheck,
  onToggle,
  onCheckedKeysChange,
  onExpandedKeysChange,
  children,
}) => {
  const [expandedState, setExpandedState] = useState<string[]>(() =>
    defaultExpandAll ? collectExpandableKeys(data) : [...defaultExpandedKeys]
  );
  const [checkedState, setCheckedState] = useState<string[]>(() => [
    ...defaultCheckedKeys,
  ]);
  const [syncedExpanded, setSyncedExpanded] = useState(expandedKeys);
  const [syncedChecked, setSyncedChecked] = useState(checkedKeys);
  const [syncedExpandAll, setSyncedExpandAll] = useState(defaultExpandAll);

  // A controlled prop wins — the internal state follows it.
  if (expandedKeys !== undefined && expandedKeys !== syncedExpanded) {
    setSyncedExpanded(expandedKeys);
    setExpandedState([...expandedKeys]);
  }
  if (checkedKeys !== undefined && checkedKeys !== syncedChecked) {
    setSyncedChecked(checkedKeys);
    setCheckedState([...checkedKeys]);
  }

  // `defaultExpandAll` only seeds the initial state — when it is toggled the
  // expansion is recomputed.
  if (defaultExpandAll !== syncedExpandAll) {
    setSyncedExpandAll(defaultExpandAll);
    setExpandedState(defaultExpandAll ? collectExpandableKeys(data) : []);
  }

  const toggleExpand = useCallback(
    (key: string) => {
      const expanded = !expandedState.includes(key);
      const next = expanded
        ? [...expandedState, key]
        : expandedState.filter((item) => item !== key);
      setExpandedState(next);
      onExpandedKeysChange?.(next);
      onToggle?.(key, expanded);
    },
    [expandedState, onExpandedKeysChange, onToggle]
  );

  const handleSelect = useCallback(
    (node: TreeNodeData) => {
      onSelect?.(node);
    },
    [onSelect]
  );

  const handleCheck = useCallback(
    (node: TreeNodeData, checked: boolean) => {
      if (node.disabled) return;
      // Checking a node checks all of its descendants, unchecking removes
      // them again — the same rule the Vue 3 implementation uses.
      const keys = collectNodeKeys(node);
      const next = checked
        ? Array.from(new Set([...checkedState, ...keys]))
        : checkedState.filter((item) => !keys.includes(item));
      setCheckedState(next);
      onCheckedKeysChange?.(next);
      onCheck?.(node, checked);
    },
    [checkedState, onCheckedKeysChange, onCheck]
  );

  const contextValue = useMemo(
    () => ({
      showCheckbox,
      expandedKeys: expandedState,
      checkedKeys: checkedState,
      toggleExpand,
      handleSelect,
      handleCheck,
    }),
    [
      showCheckbox,
      expandedState,
      checkedState,
      toggleExpand,
      handleSelect,
      handleCheck,
    ]
  );

  const renderDataNode = (node: TreeNodeData): React.ReactNode => {
    const nodeKey = getNodeKey(node);
    const hasChildren = !!node.children && node.children.length > 0;
    const isExpanded = expandedState.includes(nodeKey);
    const isChecked = checkedState.includes(nodeKey);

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
                handleCheck(node, e.target.checked);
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
