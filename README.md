# UTree 树

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

层级数据的展开与选择。

- 分类：数据展示
- 起始版本：0.1.0
- 文档：[tree](../../../docs/components/tree.md)

## 安装

```bash
pnpm add @uilo/kit-tree
```

按需引入样式：

```ts
import '@uilo/kit-tree/style.css';
```

## 使用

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

## 示例

- `BasicDemo.vue`：基础用法
