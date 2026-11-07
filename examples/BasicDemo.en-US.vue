<script setup lang="ts">
import { ref } from 'vue';

import { UTree } from '@uilo/kit-tree';

const expanded = ref(['root']);
const nodes = [
  {
    key: 'root',
    label: 'Root',
    children: [{ key: 'child', label: 'Child' }],
  },
];
</script>

<template>
  <UTree v-model:expanded-keys="expanded" :nodes="nodes" label="Outline" />
</template>
