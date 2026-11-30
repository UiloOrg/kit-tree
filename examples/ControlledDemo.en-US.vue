<script setup lang="ts">
import { computed, ref } from 'vue';

import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'workspace',
    label: 'Workspace',
    children: [
      { key: 'overview', label: 'Overview' },
      { key: 'members', label: 'Members' },
    ],
  },
  {
    key: 'settings',
    label: 'Settings',
    children: [
      { key: 'security', label: 'Security' },
      { key: 'billing', label: 'Billing' },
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
      label="Workspace tree"
    />
    <p class="demo-hint">Current node: {{ selectedLabel }}</p>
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
