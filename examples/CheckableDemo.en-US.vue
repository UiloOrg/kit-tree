<script setup lang="ts">
import { ref } from 'vue';

import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'design',
    label: 'Design',
    children: [
      { key: 'foundations', label: 'Foundations' },
      { key: 'components', label: 'Components' },
    ],
  },
  {
    key: 'engineering',
    label: 'Engineering',
    children: [
      { key: 'frontend', label: 'Frontend' },
      { key: 'backend', label: 'Backend' },
    ],
  },
];

const cascadeChecked = ref(['foundations']);
const strictChecked = ref(['frontend']);
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">Parent-child linked</h3>
      <UTree
        v-model:checked-keys="cascadeChecked"
        :nodes="nodes"
        checkable
        default-expand-all
        label="Linked check"
      />
      <p class="demo-hint">{{ cascadeChecked.length }} nodes checked</p>
    </section>
    <section class="demo-section">
      <h3 class="demo-title">Strict</h3>
      <UTree
        v-model:checked-keys="strictChecked"
        :nodes="nodes"
        checkable
        check-strictly
        default-expand-all
        label="Strict check"
      />
      <p class="demo-hint">{{ strictChecked.length }} nodes checked</p>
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
