<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UTree 树

[English](https://github.com/UiloOrg/kit-tree/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

层级数据的展开、选择与勾选，支持父子联动、键盘导航、空状态与自定义节点。

- 分类：数据展示
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-tree](https://github.com/UiloOrg/kit-tree)
- 文档：[uiloorg.github.io/kit/zh-CN/components/tree](https://uiloorg.github.io/kit/zh-CN/components/tree)

## 安装

```bash
pnpm add @uilo/kit-tree
```

## 使用

```ts
import { UTree } from '@uilo/kit-tree';
```

## 示例

### 基础用法

```vue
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
    label="项目文件"
  />
</template>
```

### 受控展开与选择

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';

import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'workspace',
    label: '工作区',
    children: [
      { key: 'overview', label: '概览' },
      { key: 'members', label: '成员' },
    ],
  },
  {
    key: 'settings',
    label: '设置',
    children: [
      { key: 'security', label: '安全' },
      { key: 'billing', label: '账单' },
    ],
  },
];

const expandedKeys = ref(['workspace']);
const selectedKey = ref('overview');
const selectedLabel = computed(() => {
  const find = (list: TreeNode[]): string | undefined => {
    for (const node of list) {
      if (node.key === selectedKey.value) return node.label;
      const child = node.children ? find(node.children) : undefined;
      if (child) return child;
    }
    return undefined;
  };
  return find(nodes) ?? selectedKey.value;
});
</script>

<template>
  <div class="demo-stack">
    <UTree
      v-model:expanded-keys="expandedKeys"
      v-model:selected-key="selectedKey"
      :nodes="nodes"
      label="工作区目录"
    />
    <p class="demo-hint">当前节点：{{ selectedLabel }}</p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### 复选与联动

```vue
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
```

### 自定义节点与空态

```vue
<script setup lang="ts">
import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'apps',
    label: '应用',
    icon: '◆',
    children: [
      { key: 'hub', label: 'Uilo Hub' },
      { key: 'launcher', label: 'Uilo Launcher' },
    ],
  },
  { key: 'docs', label: '文档', icon: '◆' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">自定义节点</h3>
      <UTree :nodes="nodes" default-expand-all label="自定义节点">
        <template #node="{ node }">
          <span class="demo-node">
            <span>{{ node.label }}</span>
            <span v-if="node.children?.length" class="demo-count">
              {{ node.children.length }}
            </span>
          </span>
        </template>
      </UTree>
    </section>
    <section class="demo-section">
      <h3 class="demo-title">空数据</h3>
      <UTree :nodes="[]" label="空树">
        <template #empty>
          <span class="demo-empty">
            <strong>还没有节点</strong>
            <span>创建后会显示在这里</span>
          </span>
        </template>
      </UTree>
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

.demo-node {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  justify-content: space-between;
  width: 100%;
}

.demo-count {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.demo-empty {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-1);
}

.demo-empty strong {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性                   | 类型         | 默认值  | 说明                                                     |
| ---------------------- | ------------ | ------- | -------------------------------------------------------- |
| `nodes?`               | `TreeNode[]` | `[]`    | 根节点。                                                 |
| `expandedKeys?`        | `string[]`   | `—`     | 展开的节点键；传入时受控。                               |
| `defaultExpandedKeys?` | `string[]`   | `[]`    | 默认展开的节点键。                                       |
| `defaultExpandAll?`    | `boolean`    | `false` | 默认展开全部节点。                                       |
| `selectedKey?`         | `string`     | `—`     | 选中的节点键；传入时受控。                               |
| `defaultSelectedKey?`  | `string`     | `''`    | 默认选中的节点键。                                       |
| `multiple?`            | `boolean`    | `false` | 是否多选（不依赖复选框）。                               |
| `selectedKeys?`        | `string[]`   | `—`     | 多选时选中的节点键；传入时受控。                         |
| `defaultSelectedKeys?` | `string[]`   | `[]`    | 多选时默认选中的节点键。                                 |
| `depthOffset?`         | `number`     | `0`     | ARIA 层级偏移；drill 模式从中间层级渲染时使用。          |
| `indentOffset?`        | `number`     | `0`     | 视觉缩进偏移；drill/columns 已由外部层级承载时抵消缩进。 |
| `checkable?`           | `boolean`    | `false` | 显示复选框。                                             |
| `checkedKeys?`         | `string[]`   | `—`     | 勾选的节点键；传入时受控。                               |
| `defaultCheckedKeys?`  | `string[]`   | `[]`    | 默认勾选的节点键。                                       |
| `checkStrictly?`       | `boolean`    | `false` | 勾选不联动父子节点。                                     |
| `checkOnSelect?`       | `boolean`    | `false` | 勾选模式下点击节点文本也切换勾选。                       |
| `indent?`              | `number`     | `16`    | 每级缩进像素。                                           |
| `emptyText?`           | `string`     | `''`    | 空数据文案。                                             |
| `label?`               | `string`     | `''`    | 可访问名称。                                             |

### 事件

| 事件                  | 参数                               | 说明                     |
| --------------------- | ---------------------------------- | ------------------------ |
| `update:expandedKeys` | `[keys: string[]]`                 | 展开状态变化。           |
| `select`              | `[key: string]`                    | 选中节点。               |
| `update:selectedKey`  | `[key: string]`                    | 选中节点变化。           |
| `update:selectedKeys` | `[keys: string[]]`                 | 多选节点变化。           |
| `update:checkedKeys`  | `[keys: string[]]`                 | 勾选节点变化。           |
| `check-change`        | `[keys: string[], node: TreeNode]` | 勾选节点变化（含节点）。 |

### 实例方法

| 方法          | 类型                                     | 说明                   |
| ------------- | ---------------------------------------- | ---------------------- |
| `root`        | `HTMLElement \| null`                    | 根元素。               |
| `focus`       | `() => void`                             | 聚焦当前可聚焦节点。   |
| `expandAll`   | `() => void`                             | 展开全部可展开节点。   |
| `collapseAll` | `() => void`                             | 收起全部节点。         |
| `toggle`      | `(key: string) => void`                  | 切换指定节点展开状态。 |
| `toggleCheck` | `(key: string, value?: boolean) => void` | 切换指定节点勾选状态。 |

### 插槽

| 插槽    | 参数                                                                                                    | 说明             |
| ------- | ------------------------------------------------------------------------------------------------------- | ---------------- |
| `node`  | `node: TreeNode`<br>`depth: number`<br>`expanded: boolean`<br>`selected: boolean`<br>`checked: boolean` | 自定义节点内容。 |
| `empty` | —                                                                                                       | 自定义空状态。   |

### 类型定义

#### `TreeNode`

树节点。

| 字段          | 类型         | 默认值  | 说明                                               |
| ------------- | ------------ | ------- | -------------------------------------------------- |
| `key`         | `string`     | `—`     | 唯一键。                                           |
| `label`       | `string`     | `—`     | 可见文本。                                         |
| `children?`   | `TreeNode[]` | `—`     | 子节点。                                           |
| `icon?`       | `string`     | `—`     | 图标文本。                                         |
| `disabled?`   | `boolean`    | `false` | 是否禁用。                                         |
| `selectable?` | `boolean`    | `true`  | 是否可选择；为 false 的分支节点点击时仅展开/收起。 |
