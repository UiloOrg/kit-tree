/** 树节点。 */
export interface TreeNode {
  /** 唯一键。 */
  key: string;
  /** 可见文本。 */
  label: string;
  /** 子节点。 */
  children?: TreeNode[];
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
}

/** 树属性。 */
export interface Props {
  /** 根节点。 */
  nodes?: TreeNode[];
  /** 展开的节点键。 */
  expandedKeys?: string[];
  /** 选中的节点键。 */
  selectedKey?: string;
  /** 可访问名称。 */
  label?: string;
}

/** 树事件。 */
export interface Emits {
  /** 展开状态变化。 */
  'update:expandedKeys': [keys: string[]];
  /** 选中节点。 */
  select: [key: string];
}
