import { createContext, useContext } from 'react';

export interface TreeNodeData {
  label: string;
  /** Unique key used for expansion / checking. Defaults to `label`. */
  key?: string;
  children?: TreeNodeData[];
  disabled?: boolean;
}

export interface TreeContextType {
  showCheckbox: boolean;
  expandedKeys: string[];
  checkedKeys: string[];
  toggleExpand: (key: string) => void;
  handleSelect: (node: TreeNodeData) => void;
  /** Toggles a node and its descendants, like the Vue 3 implementation. */
  handleCheck: (node: TreeNodeData, checked: boolean) => void;
}

export const TreeContext = createContext<TreeContextType>({
  showCheckbox: false,
  expandedKeys: [],
  checkedKeys: [],
  toggleExpand: () => {},
  handleSelect: () => {},
  handleCheck: () => {},
});

export const useTreeContext = () => useContext(TreeContext);

/**
 * The expansion / check key of a node. `key` wins over `label` so that
 * duplicated labels can still be addressed individually.
 */
export const getNodeKey = (node: { label: string; key?: string }) =>
  node.key ?? node.label;

/**
 * The key of a node and the keys of all of its descendants.
 */
export const collectNodeKeys = (node: TreeNodeData): string[] => [
  getNodeKey(node),
  ...(node.children ?? []).flatMap(collectNodeKeys),
];

/**
 * The keys of every node that has children — the nodes `defaultExpandAll`
 * expands.
 */
export const collectExpandableKeys = (nodes: TreeNodeData[]): string[] =>
  nodes.flatMap((node) =>
    node.children && node.children.length > 0
      ? [getNodeKey(node), ...collectExpandableKeys(node.children)]
      : [],
  );
