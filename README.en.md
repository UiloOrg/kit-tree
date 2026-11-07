# UTree Tree

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Expandable and selectable hierarchical data.

- Category：Data Display
- Since：0.1.0
- Docs：[tree](../../../docs/en/components/tree.md)

## Install

```bash
pnpm add @uilo/kit-tree
```

Import styles：

```ts
import '@uilo/kit-tree/style.css';
```

## Usage

```vue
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
```

## API

### Props

| Prop            | Type         | Default | Description      |
| --------------- | ------------ | ------- | ---------------- |
| `nodes?`        | `TreeNode[]` | `—`     | Root nodes.      |
| `expandedKeys?` | `string[]`   | `—`     | Expanded keys.   |
| `selectedKey?`  | `string`     | `—`     | Selected key.    |
| `label?`        | `string`     | `—`     | Accessible name. |

### Events

| Event                 | Payload            | Description                      |
| --------------------- | ------------------ | -------------------------------- |
| `update:expandedKeys` | `[keys: string[]]` | Emitted when expansion changes.  |
| `select`              | `[key: string]`    | Emitted when a node is selected. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
