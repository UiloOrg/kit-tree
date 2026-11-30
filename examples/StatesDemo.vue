<script setup lang="ts">
import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'apps',
    label: '应用',
    icon: '◆',
    children: [
      { key: 'hub', label: 'Uilo Hub' },
      { key: 'launcher', label: 'Uilo Launcher' },
    ],
  },
  { key: 'docs', label: '文档', icon: '◆' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">自定义节点</h3>
      <UTree :nodes="nodes" default-expand-all label="自定义节点">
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
      <h3 class="demo-title">空数据</h3>
      <UTree :nodes="[]" label="空树">
        <template #empty>
          <span class="demo-empty">
            <strong>还没有节点</strong>
            <span>创建后会显示在这里</span>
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
