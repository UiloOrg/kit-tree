<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UTree Tree

English | [简体中文](https://github.com/UiloOrg/kit-tree/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Hierarchical data with expand, select and check, parent-child linkage, keyboard navigation, empty state and custom nodes.

- Category: Data Display
- Since: 0.1.0
- Repository: [UiloOrg/kit-tree](https://github.com/UiloOrg/kit-tree)
- Documentation: [uiloorg.github.io/kit/components/tree](https://uiloorg.github.io/kit/components/tree)

## Install

```bash
pnpm add @uilo/kit-tree
```

## Usage

```ts
import { UTree } from '@uilo/kit-tree';
```

## Examples

### Basic usage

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
    label="Project files"
  />
</template>
```

### Controlled expand and select

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';

import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'workspace',
    label: 'Workspace',
    children: [
      { key: 'overview', label: 'Overview' },
      { key: 'members', label: 'Members' },
    ],
  },
  {
    key: 'settings',
    label: 'Settings',
    children: [
      { key: 'security', label: 'Security' },
      { key: 'billing', label: 'Billing' },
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
      label="Workspace tree"
    />
    <p class="demo-hint">Current node: {{ selectedLabel }}</p>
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

### Checkable and linkage

```vue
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
```

### Custom nodes and empty state

```vue
<script setup lang="ts">
import { UTree, type TreeNode } from '@uilo/kit-tree';

const nodes: TreeNode[] = [
  {
    key: 'apps',
    label: 'Apps',
    icon: '◆',
    children: [
      { key: 'hub', label: 'Uilo Hub' },
      { key: 'launcher', label: 'Uilo Launcher' },
    ],
  },
  { key: 'docs', label: 'Docs', icon: '◆' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">Custom nodes</h3>
      <UTree :nodes="nodes" default-expand-all label="Custom nodes">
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
      <h3 class="demo-title">Empty</h3>
      <UTree :nodes="[]" label="Empty tree">
        <template #empty>
          <span class="demo-empty">
            <strong>No nodes yet</strong>
            <span>Nodes will appear here once created</span>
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

### Props

| Prop                   | Type         | Default | Description                                                     |
| ---------------------- | ------------ | ------- | --------------------------------------------------------------- |
| `nodes?`               | `TreeNode[]` | `[]`    | Root nodes.                                                     |
| `expandedKeys?`        | `string[]`   | `—`     | Expanded keys; controlled when provided.                        |
| `defaultExpandedKeys?` | `string[]`   | `[]`    | Default expanded keys.                                          |
| `defaultExpandAll?`    | `boolean`    | `false` | Expand all nodes by default.                                    |
| `selectedKey?`         | `string`     | `—`     | Selected key; controlled when provided.                         |
| `defaultSelectedKey?`  | `string`     | `''`    | Default selected key.                                           |
| `multiple?`            | `boolean`    | `false` | Enable multiple selection without checkboxes.                   |
| `selectedKeys?`        | `string[]`   | `—`     | Selected keys for multiple selection; controlled when provided. |
| `defaultSelectedKeys?` | `string[]`   | `[]`    | Default selected keys for multiple selection.                   |
| `depthOffset?`         | `number`     | `0`     | ARIA depth offset for drill-in rendering.                       |
| `indentOffset?`        | `number`     | `0`     | —                                                               |
| `checkable?`           | `boolean`    | `false` | Show checkboxes.                                                |
| `checkedKeys?`         | `string[]`   | `—`     | Checked keys; controlled when provided.                         |
| `defaultCheckedKeys?`  | `string[]`   | `[]`    | Default checked keys.                                           |
| `checkStrictly?`       | `boolean`    | `false` | Check nodes without parent-child linkage.                       |
| `checkOnSelect?`       | `boolean`    | `false` | Toggle check state when a node label is clicked.                |
| `indent?`              | `number`     | `16`    | Indent in pixels per level.                                     |
| `emptyText?`           | `string`     | `''`    | Empty text.                                                     |
| `label?`               | `string`     | `''`    | Accessible name.                                                |

### Events

| Event                 | Payload                            | Description                         |
| --------------------- | ---------------------------------- | ----------------------------------- |
| `update:expandedKeys` | `[keys: string[]]`                 | Expanded keys changed.              |
| `select`              | `[key: string]`                    | Node selected.                      |
| `update:selectedKey`  | `[key: string]`                    | Selected key changed.               |
| `update:selectedKeys` | `[keys: string[]]`                 | Multiple selection changed.         |
| `update:checkedKeys`  | `[keys: string[]]`                 | Checked keys changed.               |
| `check-change`        | `[keys: string[], node: TreeNode]` | Checked keys changed with the node. |

### Exposed API

| Method        | Type                                     | Description |
| ------------- | ---------------------------------------- | ----------- |
| `root`        | `HTMLElement \| null`                    | —           |
| `focus`       | `() => void`                             | —           |
| `expandAll`   | `() => void`                             | —           |
| `collapseAll` | `() => void`                             | —           |
| `toggle`      | `(key: string) => void`                  | —           |
| `toggleCheck` | `(key: string, value?: boolean) => void` | —           |

### Slots

| Slot    | Payload                                                                                                 | Description          |
| ------- | ------------------------------------------------------------------------------------------------------- | -------------------- |
| `node`  | `node: TreeNode`<br>`depth: number`<br>`expanded: boolean`<br>`selected: boolean`<br>`checked: boolean` | Custom node content. |
| `empty` | —                                                                                                       | Custom empty state.  |

### Type definitions

#### `TreeNode`

Tree node.

| Field         | Type         | Default | Description                                                      |
| ------------- | ------------ | ------- | ---------------------------------------------------------------- |
| `key`         | `string`     | `—`     | Unique key.                                                      |
| `label`       | `string`     | `—`     | Visible text.                                                    |
| `children?`   | `TreeNode[]` | `—`     | Child nodes.                                                     |
| `icon?`       | `string`     | `—`     | Icon text.                                                       |
| `disabled?`   | `boolean`    | `false` | Whether disabled.                                                |
| `selectable?` | `boolean`    | `true`  | Whether selectable; non-selectable branch nodes toggle on click. |
