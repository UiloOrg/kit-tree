<script setup lang="ts">
import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'apps',
    label: 'Apps',
    icon: '◆',
    children: [
      { key: 'hub', label: 'Uilo Hub' },
      { key: 'launcher', label: 'Uilo Launcher' },
    ],
  },
  { key: 'docs', label: 'Docs', icon: '◆' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">Custom nodes</h3>
      <UTree :nodes="nodes" default-expand-all label="Custom nodes">
        <template #node="{ node }">
          <span class="demo-node">
            <span>{{ node.label }}</span>
            <span v-if="node.children?.length" class="demo-count">
              {{ node.children.length }}
            </span>
          </span>
        </template>
      </UTree>
    </section>
    <section class="demo-section">
      <h3 class="demo-title">Empty</h3>
      <UTree :nodes="[]" label="Empty tree">
        <template #empty>
          <span class="demo-empty">
            <strong>No nodes yet</strong>
            <span>Nodes will appear here once created</span>
          </span>
        </template>
      </UTree>
    </section>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-section {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-node {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  justify-content: space-between;
  width: 100%;
}

.demo-count {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.demo-empty {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-1);
}

.demo-empty strong {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
