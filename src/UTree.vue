<script lang="ts">
/**
 * 树节点。
 * @en Tree node.
 */
export interface TreeNode {
  /**
   * 唯一键。
   * @en Unique key.
   */
  key: string;
  /**
   * 可见文本。
   * @en Visible text.
   */
  label: string;
  /**
   * 子节点。
   * @en Child nodes.
   */
  children?: TreeNode[];
  /**
   * 图标文本。
   * @en Icon text.
   */
  icon?: string;
  /**
   * 是否禁用。
   * @en Whether disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否可选择；为 false 的分支节点点击时仅展开/收起。
   * @en Whether selectable; non-selectable branch nodes toggle on click.
   * @default true
   */
  selectable?: boolean;
}

/** 树属性。 */
export interface Props {
  /** 根节点。 */
  nodes?: TreeNode[];
  /** 展开的节点键；传入时受控。 */
  expandedKeys?: string[];
  /** 默认展开的节点键。 */
  defaultExpandedKeys?: string[];
  /**
   * 默认展开全部节点。
   * @default false
   */
  defaultExpandAll?: boolean;
  /** 选中的节点键；传入时受控。 */
  selectedKey?: string;
  /** 默认选中的节点键。 */
  defaultSelectedKey?: string;
  /**
   * 是否多选（不依赖复选框）。
   * @default false
   */
  multiple?: boolean;
  /** 多选时选中的节点键；传入时受控。 */
  selectedKeys?: string[];
  /** 多选时默认选中的节点键。 */
  defaultSelectedKeys?: string[];
  /**
   * ARIA 层级偏移；drill 模式从中间层级渲染时使用。
   * @default 0
   */
  depthOffset?: number;
  /**
   * 视觉缩进偏移；drill/columns 已由外部层级承载时抵消缩进。
   * @default 0
   */
  indentOffset?: number;
  /**
   * 显示复选框。
   * @default false
   */
  checkable?: boolean;
  /** 勾选的节点键；传入时受控。 */
  checkedKeys?: string[];
  /** 默认勾选的节点键。 */
  defaultCheckedKeys?: string[];
  /**
   * 勾选不联动父子节点。
   * @default false
   */
  checkStrictly?: boolean;
  /**
   * 勾选模式下点击节点文本也切换勾选。
   * @default false
   */
  checkOnSelect?: boolean;
  /**
   * 每级缩进像素。
   * @default 16
   */
  indent?: number;
  /** 空数据文案。 */
  emptyText?: string;
  /** 可访问名称。 */
  label?: string;
}

/** 树事件。 */
export interface Emits {
  /** 展开状态变化。 */
  'update:expandedKeys': [keys: string[]];
  /** 选中节点。 */
  select: [key: string];
  /** 选中节点变化。 */
  'update:selectedKey': [key: string];
  /** 多选节点变化。 */
  'update:selectedKeys': [keys: string[]];
  /** 勾选节点变化。 */
  'update:checkedKeys': [keys: string[]];
  /** 勾选节点变化（含节点）。 */
  'check-change': [keys: string[], node: TreeNode];
}

/** 树暴露。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 聚焦当前可聚焦节点。 */
  focus: () => void;
  /** 展开全部可展开节点。 */
  expandAll: () => void;
  /** 收起全部节点。 */
  collapseAll: () => void;
  /** 切换指定节点展开状态。 */
  toggle: (key: string) => void;
  /** 切换指定节点勾选状态。 */
  toggleCheck: (key: string, value?: boolean) => void;
}

/** 树插槽。 */
export interface Slots {
  /** 自定义节点内容。 */
  node: (scope: {
    node: TreeNode;
    depth: number;
    expanded: boolean;
    selected: boolean;
    checked: boolean;
  }) => unknown;
  /** 自定义空状态。 */
  empty: () => unknown;
}
</script>

<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
import { useComponentProps, useInputMode, useUiloLocale } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
import { computed, nextTick, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  nodes: () => [],
  expandedKeys: undefined,
  selectedKey: undefined,
  selectedKeys: undefined,
  checkedKeys: undefined,
  defaultExpandedKeys: () => [],
  defaultExpandAll: false,
  defaultSelectedKey: '',
  multiple: false,
  defaultSelectedKeys: () => [],
  depthOffset: 0,
  indentOffset: 0,
  checkable: false,
  defaultCheckedKeys: () => [],
  checkStrictly: false,
  checkOnSelect: false,
  indent: 16,
  emptyText: '',
  label: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UTree', rawProps);
const inputMode = useInputMode();
const resolvedIndent = computed(() =>
  inputMode.value.coarsePointer ? Math.min(props.indent, 20) : props.indent,
);
const { locale } = useUiloLocale();
defineSlots<Slots>();

interface FlatNode {
  node: TreeNode;
  depth: number;
  parentKey?: string;
  hasChildren: boolean;
  expanded: boolean;
}

const expandableKeys = (nodes: TreeNode[]): string[] => {
  const out: string[] = [];
  const walk = (list: TreeNode[]): void => {
    for (const node of list) {
      if (node.children?.length) {
        out.push(node.key);
        walk(node.children);
      }
    }
  };
  walk(nodes);
  return out;
};

const innerExpanded = ref<string[]>(
  props.defaultExpandAll ? expandableKeys(props.nodes) : [...props.defaultExpandedKeys],
);
watch(
  () => props.expandedKeys,
  (value) => {
    if (value !== undefined) innerExpanded.value = [...value];
  },
  { deep: true },
);
const resolvedExpandedKeys = computed(() => props.expandedKeys ?? innerExpanded.value);
const expanded = computed(() => new Set(resolvedExpandedKeys.value));

const innerSelected = ref(props.defaultSelectedKey);
watch(
  () => props.selectedKey,
  (value) => {
    if (value !== undefined) innerSelected.value = value;
  },
);
const resolvedSelectedKey = computed(() => props.selectedKey ?? innerSelected.value);

const innerSelectedKeys = ref<string[]>([...props.defaultSelectedKeys]);
watch(
  () => props.selectedKeys,
  (value) => {
    if (value !== undefined) innerSelectedKeys.value = [...value];
  },
  { deep: true },
);
const resolvedSelectedKeys = computed<string[]>(
  () => props.selectedKeys ?? innerSelectedKeys.value,
);
const selectedSet = computed(() => new Set(resolvedSelectedKeys.value));
const isSelected = (node: TreeNode): boolean =>
  props.multiple ? selectedSet.value.has(node.key) : resolvedSelectedKey.value === node.key;

const innerChecked = ref<string[]>([...props.defaultCheckedKeys]);
watch(
  () => props.checkedKeys,
  (value) => {
    if (value !== undefined) innerChecked.value = [...value];
  },
  { deep: true },
);
const resolvedCheckedKeys = computed(() => props.checkedKeys ?? innerChecked.value);
const checked = computed(() => new Set(resolvedCheckedKeys.value));

const flat = computed<FlatNode[]>(() => {
  const out: FlatNode[] = [];
  const walk = (nodes: TreeNode[], depth: number, parentKey?: string): void => {
    for (const node of nodes) {
      const children = node.children ?? [];
      const hasChildren = children.length > 0;
      const isExpanded = expanded.value.has(node.key);
      out.push({ node, depth, parentKey, hasChildren, expanded: isExpanded });
      if (hasChildren && isExpanded) walk(children, depth + 1, node.key);
    }
  };
  walk(props.nodes, 1 + Math.max(0, props.depthOffset));
  return out;
});

const focusKey = ref('');
const itemRefs = new Map<string, HTMLElement>();
const setItemRef = (key: string, element: Element | null): void => {
  if (element instanceof HTMLElement) itemRefs.set(key, element);
  else itemRefs.delete(key);
};
const tabbableKey = computed(() => {
  if (focusKey.value && flat.value.some((item) => item.node.key === focusKey.value)) {
    return focusKey.value;
  }
  if (props.multiple) {
    const selected = flat.value.find((item) => selectedSet.value.has(item.node.key));
    if (selected) return selected.node.key;
  } else if (flat.value.some((item) => item.node.key === resolvedSelectedKey.value)) {
    return resolvedSelectedKey.value;
  }
  return flat.value[0]?.node.key ?? '';
});

const focusNode = (key: string): void => {
  focusKey.value = key;
  void nextTick(() => itemRefs.get(key)?.focus());
};

const toggle = (node: TreeNode): void => {
  if (node.disabled || !node.children?.length) return;
  const next = new Set(expanded.value);
  const nextExpanded = !next.has(node.key);
  if (nextExpanded) next.add(node.key);
  else next.delete(node.key);
  if (props.expandedKeys === undefined) innerExpanded.value = [...next];
  emit('update:expandedKeys', [...next]);
};

const select = (node: TreeNode): void => {
  if (node.disabled || node.selectable === false) return;
  if (props.checkable && props.checkOnSelect) {
    toggleCheck(node, !isChecked(node));
    emit('select', node.key);
    return;
  }
  if (props.multiple) {
    const next = selectedSet.value.has(node.key)
      ? resolvedSelectedKeys.value.filter((key) => key !== node.key)
      : [...resolvedSelectedKeys.value, node.key];
    if (props.selectedKeys === undefined) innerSelectedKeys.value = next;
    emit('update:selectedKeys', next);
    emit('select', node.key);
    return;
  }
  if (resolvedSelectedKey.value !== node.key) {
    if (props.selectedKey === undefined) innerSelected.value = node.key;
    emit('update:selectedKey', node.key);
  }
  emit('select', node.key);
};

const subtreeKeys = (node: TreeNode): string[] => {
  if (node.disabled) return [];
  return [node.key, ...(node.children ?? []).flatMap(subtreeKeys)];
};

const allLeafKeys = (node: TreeNode): string[] => {
  if (node.disabled) return [];
  if (!node.children?.length) return [node.key];
  return node.children.flatMap(allLeafKeys);
};

const isChecked = (node: TreeNode): boolean => {
  if (checked.value.has(node.key)) return true;
  if (!node.children?.length) return false;
  const leaves = allLeafKeys(node);
  return leaves.length > 0 && leaves.every((key) => checked.value.has(key));
};

const isIndeterminate = (node: TreeNode): boolean => {
  if (!node.children?.length || isChecked(node)) return false;
  const leaves = allLeafKeys(node);
  return leaves.some((key) => checked.value.has(key));
};

const toggleCheck = (node: TreeNode, value = !isChecked(node)): void => {
  if (node.disabled) return;
  const next = new Set(checked.value);
  const keys = props.checkStrictly ? [node.key] : subtreeKeys(node);
  for (const key of keys) {
    if (value) next.add(key);
    else next.delete(key);
  }
  if (!props.checkStrictly) {
    const walk = (list: TreeNode[], parent?: TreeNode): boolean => {
      let all = true;
      for (const item of list) {
        const childAll = item.children?.length ? walk(item.children, item) : next.has(item.key);
        if (item.children?.length) {
          if (childAll) next.add(item.key);
          else next.delete(item.key);
        }
        all = all && childAll;
      }
      if (parent && all) next.add(parent.key);
      return all;
    };
    walk(props.nodes);
  }
  const result = [...next];
  if (props.checkedKeys === undefined) innerChecked.value = result;
  emit('update:checkedKeys', result);
  emit('check-change', result, node);
};

const moveFocus = (offset: number): void => {
  const index = flat.value.findIndex((item) => item.node.key === focusKey.value);
  const next = flat.value[index + offset];
  if (next) focusNode(next.node.key);
};

const firstChild = (item: FlatNode): FlatNode | undefined => {
  const index = flat.value.findIndex((entry) => entry.node.key === item.node.key);
  const next = flat.value[index + 1];
  return next && next.depth === item.depth + 1 ? next : undefined;
};

const parentOf = (item: FlatNode): FlatNode | undefined =>
  flat.value.find((entry) => entry.node.key === item.parentKey);

const handleVerticalKey = (key: string): boolean => {
  if (key === 'ArrowDown') moveFocus(1);
  else if (key === 'ArrowUp') moveFocus(-1);
  else if (key === 'Home') {
    const first = flat.value[0];
    if (first) focusNode(first.node.key);
  } else if (key === 'End') {
    const last = flat.value[flat.value.length - 1];
    if (last) focusNode(last.node.key);
  } else {
    return false;
  }
  return true;
};

const handleHorizontalKey = (item: FlatNode, key: string): boolean => {
  if (key === 'ArrowRight') {
    if (item.hasChildren && !item.expanded) toggle(item.node);
    else {
      const child = firstChild(item);
      if (child) focusNode(child.node.key);
    }
    return true;
  }
  if (key === 'ArrowLeft') {
    if (item.expanded) toggle(item.node);
    else {
      const parent = parentOf(item);
      if (parent) focusNode(parent.node.key);
    }
    return true;
  }
  return false;
};

const findNode = (nodes: TreeNode[], key: string): TreeNode | undefined => {
  for (const node of nodes) {
    if (node.key === key) return node;
    const found = node.children ? findNode(node.children, key) : undefined;
    if (found) return found;
  }
  return undefined;
};

const allExpandable = computed(() => expandableKeys(props.nodes));
const setExpanded = (keys: string[]): void => {
  if (props.expandedKeys === undefined) innerExpanded.value = [...keys];
  emit('update:expandedKeys', [...keys]);
};
const expandAll = (): void => setExpanded(allExpandable.value);
const collapseAll = (): void => setExpanded([]);
const toggleByKey = (key: string): void => {
  const node = findNode(props.nodes, key);
  if (node) toggle(node);
};
const toggleCheckByKey = (key: string, value?: boolean): void => {
  const node = findNode(props.nodes, key);
  if (node) toggleCheck(node, value);
};

const rootEl = ref<HTMLElement | null>(null);
const focus = (): void => itemRefs.get(tabbableKey.value)?.focus();

defineExpose({
  root: rootEl,
  focus,
  expandAll,
  collapseAll,
  toggle: toggleByKey,
  toggleCheck: toggleCheckByKey,
});

const onKeydown = (item: FlatNode, event: KeyboardEvent): void => {
  const handled =
    handleVerticalKey(event.key) ||
    handleHorizontalKey(item, event.key) ||
    ((event.key === 'Enter' || event.key === ' ') && (select(item.node), true));
  if (handled) event.preventDefault();
};
</script>

<template>
  <ul
    ref="rootEl"
    class="u-tree"
    role="tree"
    v-bind="{
      ...(label ? { 'aria-label': label } : {}),
      ...(multiple ? { 'aria-multiselectable': 'true' } : {}),
    }"
  >
    <li v-if="flat.length === 0" class="u-tree__empty" role="none">
      <slot name="empty">{{ emptyText || locale.common.empty }}</slot>
    </li>
    <li
      v-for="entry in flat"
      :key="entry.node.key"
      :ref="(element) => setItemRef(entry.node.key, element as Element | null)"
      class="u-tree__item"
      :class="{
        'is-selected': isSelected(entry.node),
        'is-disabled': entry.node.disabled,
        'is-checked': checkable && isChecked(entry.node),
      }"
      role="treeitem"
      :aria-level="entry.depth"
      :aria-expanded="entry.hasChildren ? entry.expanded : undefined"
      :aria-selected="isSelected(entry.node) ? 'true' : 'false'"
      :aria-disabled="entry.node.disabled ? 'true' : undefined"
      :tabindex="entry.node.key === tabbableKey ? 0 : -1"
      :style="{
        paddingLeft: `min(${px(Math.max(0, entry.depth - 1 - props.indentOffset) * resolvedIndent + 8)}, var(--uilo-size-120))`,
      }"
      @focusin="focusKey = entry.node.key"
      @keydown="onKeydown(entry, $event)"
    >
      <span v-if="checkable" class="u-tree__check" @click.stop @keydown.stop>
        <UCheckbox
          :model-value="isChecked(entry.node)"
          :indeterminate="isIndeterminate(entry.node)"
          :disabled="entry.node.disabled"
          :aria-label="entry.node.label"
          @update:model-value="(value) => toggleCheck(entry.node, value)"
        />
      </span>
      <button
        v-if="entry.hasChildren"
        type="button"
        class="u-tree__toggle"
        tabindex="-1"
        :disabled="entry.node.disabled"
        :aria-label="entry.expanded ? locale.tree.collapse : locale.tree.expand"
        @click.stop="toggle(entry.node)"
      >
        {{ entry.expanded ? '▾' : '▸' }}
      </button>
      <span v-else class="u-tree__spacer" aria-hidden="true" />
      <span v-if="entry.node.icon" class="u-tree__icon" aria-hidden="true">
        {{ entry.node.icon }}
      </span>
      <button
        type="button"
        class="u-tree__label"
        tabindex="-1"
        :disabled="entry.node.disabled"
        @click="
          entry.node.selectable === false && entry.hasChildren
            ? toggle(entry.node)
            : select(entry.node)
        "
      >
        <slot
          name="node"
          :node="entry.node"
          :depth="entry.depth"
          :expanded="entry.expanded"
          :selected="isSelected(entry.node)"
          :checked="isChecked(entry.node)"
        >
          {{ entry.node.label }}
        </slot>
      </button>
    </li>
  </ul>
</template>

<style scoped>
.u-tree {
  margin: 0;
  padding: var(--uilo-space-1);
  list-style: none;
}

.u-tree__item {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-1);
  min-height: max(var(--uilo-row-height-compact), var(--uilo-control-height-touch-min));
  border-radius: var(--uilo-radius-sm);
  font-size: var(--uilo-font-size-13);
}

.u-tree__item.is-selected {
  background: var(--uilo-color-bg-accent);
}

.u-tree__item.is-disabled {
  color: var(--uilo-color-text-disabled);
}

.u-tree__toggle,
.u-tree__label {
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
}

.u-tree__toggle {
  width: max(var(--uilo-size-16), var(--uilo-control-height-touch-min));
  min-height: max(var(--uilo-size-16), var(--uilo-control-height-touch-min));
  color: var(--uilo-color-text-secondary);
}

.u-tree__toggle:disabled {
  cursor: not-allowed;
}

.u-tree__spacer {
  width: max(var(--uilo-size-16), var(--uilo-control-height-touch-min));
}

.u-tree__icon {
  color: var(--uilo-color-text-muted);
}

.u-tree__label {
  flex: 1;
  min-width: 0;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  overflow-wrap: anywhere;
  text-align: left;
}

@media (pointer: coarse) {
  .u-tree__item {
    min-height: var(--uilo-size-48);
  }

  .u-tree__label {
    padding: var(--uilo-space-2) var(--uilo-space-3);
    font-size: var(--uilo-font-size-16);
    line-height: var(--uilo-line-height-snug);
  }
}

:global(html[data-uilo-touch] .u-tree__item) {
  min-height: var(--uilo-size-48);
}

:global(html[data-uilo-touch] .u-tree__label) {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-snug);
}

.u-tree__label:disabled {
  cursor: not-allowed;
}

.u-tree__check {
  display: inline-flex;
}

.u-tree__check :deep(.u-checkbox) {
  min-height: max(0 * var(--uilo-unit), var(--uilo-control-height-touch-min));
}

.u-tree__empty {
  padding: var(--uilo-space-8);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  text-align: center;
}
</style>
