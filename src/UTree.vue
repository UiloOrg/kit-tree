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
   * 是否禁用。
   * @en Whether disabled.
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
</script>

<script setup lang="ts">
import { useUiloLocale } from '@uilo/kit-config';
import { computed } from 'vue';

const props = withDefaults(defineProps<Props>(), {
  nodes: () => [],
  expandedKeys: () => [],
  selectedKey: '',
  label: '',
});
const emit = defineEmits<Emits>();
const { locale } = useUiloLocale();

interface FlatNode {
  node: TreeNode;
  depth: number;
  hasChildren: boolean;
  expanded: boolean;
}

const expanded = computed(() => new Set(props.expandedKeys));

const flat = computed(() => {
  const out: FlatNode[] = [];
  const walk = (nodes: TreeNode[], depth: number): void => {
    for (const node of nodes) {
      const children = node.children ?? [];
      const hasChildren = children.length > 0;
      const isExpanded = expanded.value.has(node.key);
      out.push({ node, depth, hasChildren, expanded: isExpanded });
      if (hasChildren && isExpanded) walk(children, depth + 1);
    }
  };
  walk(props.nodes, 1);
  return out;
});

const toggle = (node: TreeNode): void => {
  const next = new Set(expanded.value);
  if (next.has(node.key)) next.delete(node.key);
  else next.add(node.key);
  emit('update:expandedKeys', [...next]);
};

const select = (node: TreeNode): void => {
  if (node.disabled) return;
  emit('select', node.key);
};
</script>

<template>
  <ul class="u-tree" role="tree" v-bind="label ? { 'aria-label': label } : {}">
    <li
      v-for="entry in flat"
      :key="entry.node.key"
      class="u-tree__item"
      :class="{ 'is-selected': entry.node.key === selectedKey, 'is-disabled': entry.node.disabled }"
      role="treeitem"
      :aria-level="entry.depth"
      :aria-expanded="entry.hasChildren ? entry.expanded : undefined"
      v-bind="entry.node.key === selectedKey ? { 'aria-selected': 'true' } : {}"
      :style="{ paddingLeft: `${(entry.depth - 1) * 16 + 8}px` }"
    >
      <button
        v-if="entry.hasChildren"
        type="button"
        class="u-tree__toggle"
        :aria-label="entry.expanded ? locale.tree.collapse : locale.tree.expand"
        @click.stop="toggle(entry.node)"
      >
        {{ entry.expanded ? '−' : '+' }}
      </button>
      <span v-else class="u-tree__spacer" aria-hidden="true" />
      <button
        type="button"
        class="u-tree__label"
        :disabled="entry.node.disabled"
        @click="select(entry.node)"
      >
        {{ entry.node.label }}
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
  width: 16px;
  color: var(--uilo-color-text-secondary);
}

.u-tree__spacer {
  width: 16px;
}

.u-tree__label {
  flex: 1;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  text-align: left;
}

.u-tree__label:disabled {
  cursor: not-allowed;
}

.u-tree__label:focus-visible,
.u-tree__toggle:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
