# UTree Tree

English | [简体中文](https://github.com/UiloOrg/kit-tree/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Expandable and selectable hierarchical data.

- Category：Data Display
- Since：0.1.0
- Repository：[UiloOrg/kit-tree](https://github.com/UiloOrg/kit-tree)

## Install

```bash
pnpm add @uilo/kit-tree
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage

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

树节点。

| Field       | Type         | Default | Description |
| ----------- | ------------ | ------- | ----------- |
| `key`       | `string`     | `—`     | 唯一键。    |
| `label`     | `string`     | `—`     | 可见文本。  |
| `children?` | `TreeNode[]` | `—`     | 子节点。    |
| `disabled?` | `boolean`    | `false` | 是否禁用。  |
