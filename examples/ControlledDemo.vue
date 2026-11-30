<script setup lang="ts">
import { computed, ref } from 'vue';

import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'workspace',
    label: '工作区',
    children: [
      { key: 'overview', label: '概览' },
      { key: 'members', label: '成员' },
    ],
  },
  {
    key: 'settings',
    label: '设置',
    children: [
      { key: 'security', label: '安全' },
      { key: 'billing', label: '账单' },
    ],
  },
];

const expandedKeys = ref(['workspace']);
const selectedKey = ref('overview');
const selectedLabel = computed(() => {
  const find = (list: TreeNode[]): string | undefined => {
    for (const node of list) {
      if (node.key === selectedKey.value) return node.label;
      const child = node.children ? find(node.children) : undefined;
      if (child) return child;
    }
    return undefined;
  };
  return find(nodes) ?? selectedKey.value;
});
</script>

<template>
  <div class="demo-stack">
    <UTree
      v-model:expanded-keys="expandedKeys"
      v-model:selected-key="selectedKey"
      :nodes="nodes"
      label="工作区目录"
    />
    <p class="demo-hint">当前节点：{{ selectedLabel }}</p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
