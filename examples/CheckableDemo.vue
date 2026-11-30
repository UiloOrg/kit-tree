<script setup lang="ts">
import { ref } from 'vue';

import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'design',
    label: '设计',
    children: [
      { key: 'foundations', label: '基础规范' },
      { key: 'components', label: '组件规范' },
    ],
  },
  {
    key: 'engineering',
    label: '工程',
    children: [
      { key: 'frontend', label: '前端' },
      { key: 'backend', label: '后端' },
    ],
  },
];

const cascadeChecked = ref(['foundations']);
const strictChecked = ref(['frontend']);
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">父子联动</h3>
      <UTree
        v-model:checked-keys="cascadeChecked"
        :nodes="nodes"
        checkable
        default-expand-all
        label="联动勾选"
      />
      <p class="demo-hint">已勾选 {{ cascadeChecked.length }} 个节点</p>
    </section>
    <section class="demo-section">
      <h3 class="demo-title">独立勾选</h3>
      <UTree
        v-model:checked-keys="strictChecked"
        :nodes="nodes"
        checkable
        check-strictly
        default-expand-all
        label="独立勾选"
      />
      <p class="demo-hint">已勾选 {{ strictChecked.length }} 个节点</p>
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

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
