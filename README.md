# UTree Tree

English | [简体中文](https://github.com/UiloOrg/kit-tree/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Expandable and selectable hierarchical data.

- Category：Data Display
- Since：0.1.0
- Repository：[UiloOrg/kit-tree](https://github.com/UiloOrg/kit-tree)
- Documentation：[uilo.dev/components/tree](https://uilo.dev/components/tree)

## Install

```bash
pnpm add @uilo/kit-tree
```

## Usage

```ts
import { UTree } from '@uilo/kit-tree';
```

## Examples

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

### Type definitions

#### `TreeNode`

Tree node.

| Field       | Type         | Default | Description       |
| ----------- | ------------ | ------- | ----------------- |
| `key`       | `string`     | `—`     | Unique key.       |
| `label`     | `string`     | `—`     | Visible text.     |
| `children?` | `TreeNode[]` | `—`     | Child nodes.      |
| `disabled?` | `boolean`    | `false` | Whether disabled. |
