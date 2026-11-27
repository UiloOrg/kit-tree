# UTree 树

[English](https://github.com/UiloOrg/kit-tree/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

层级数据的展开与选择。

- 分类：数据展示
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-tree](https://github.com/UiloOrg/kit-tree)
- 文档：[uilo.dev/zh-CN/components/tree](https://uilo.dev/zh-CN/components/tree)

## 安装

```bash
pnpm add @uilo/kit-tree
```

## 使用

```ts
import { UTree } from '@uilo/kit-tree';
```

## 示例

```vue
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
```

## API

### 属性

| 属性            | 类型         | 默认值 | 说明           |
| --------------- | ------------ | ------ | -------------- |
| `nodes?`        | `TreeNode[]` | `—`    | 根节点。       |
| `expandedKeys?` | `string[]`   | `—`    | 展开的节点键。 |
| `selectedKey?`  | `string`     | `—`    | 选中的节点键。 |
| `label?`        | `string`     | `—`    | 可访问名称。   |

### 事件

| 事件                  | 参数               | 说明           |
| --------------------- | ------------------ | -------------- |
| `update:expandedKeys` | `[keys: string[]]` | 展开状态变化。 |
| `select`              | `[key: string]`    | 选中节点。     |

### 类型定义

#### `TreeNode`

树节点。

| 字段        | 类型         | 默认值  | 说明       |
| ----------- | ------------ | ------- | ---------- |
| `key`       | `string`     | `—`     | 唯一键。   |
| `label`     | `string`     | `—`     | 可见文本。 |
| `children?` | `TreeNode[]` | `—`     | 子节点。   |
| `disabled?` | `boolean`    | `false` | 是否禁用。 |
