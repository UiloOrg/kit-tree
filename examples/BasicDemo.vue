<script setup lang="ts">
import { ref } from 'vue';

import { UTree } from '@uilo/kit-tree';

const expanded = ref(['root']);
const nodes = [
  {
    key: 'root',
    label: '根节点',
    children: [{ key: 'child', label: '子节点' }],
  },
];
</script>

<template>
  <UTree v-model:expanded-keys="expanded" :nodes="nodes" label="目录" />
</template>
