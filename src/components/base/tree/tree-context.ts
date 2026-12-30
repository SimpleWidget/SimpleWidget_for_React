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
  handleCheck: (key: string, checked: boolean) => void;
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
