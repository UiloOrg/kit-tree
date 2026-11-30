<script setup lang="ts">
import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'src',
    label: 'src',
    icon: '◆',
    children: [
      {
        key: 'components',
        label: 'components',
        icon: '◆',
        children: [
          { key: 'button', label: 'UButton.vue', icon: '·' },
          { key: 'table', label: 'UTable.vue', icon: '·' },
        ],
      },
      {
        key: 'utils',
        label: 'utils',
        icon: '◆',
        children: [{ key: 'format', label: 'format.ts', icon: '·' }],
      },
    ],
  },
  {
    key: 'docs',
    label: 'docs',
    icon: '◆',
    children: [{ key: 'guide', label: 'guide.md', icon: '·' }],
  },
  { key: 'archive', label: 'archive', icon: '◆', disabled: true },
];
</script>

<template>
  <UTree
    :nodes="nodes"
    :default-expanded-keys="['src', 'components']"
    default-selected-key="button"
    label="Project files"
  />
</template>
