<script setup lang="ts">
import { ref } from 'vue';

import { UTree, type TreeExpose, type TreeNode } from '@uilo/kit-tree';

const singleNodes: TreeNode[] = [
  {
    key: 'root',
    label: '根节点',
    children: [
      { key: 'a', label: '节点 A' },
      { key: 'b', label: '禁用节点', disabled: true },
      { key: 'c', label: '节点 C' },
      {
        key: 'branch-x',
        label: '分支 X',
        children: [{ key: 'deep-x', label: '深层 X' }],
      },
      {
        key: 'fixed-branch',
        label: '不可选分支',
        selectable: false,
        children: [{ key: 'fixed-leaf', label: '不可选分支子项' }],
      },
      { key: 'fixed', label: '不可选节点', selectable: false },
    ],
  },
  {
    key: 'locked',
    label: '禁用分支',
    disabled: true,
    children: [{ key: 'locked-child', label: '禁用子项' }],
  },
  { key: 'fixed-root', label: '不可选根节点', selectable: false },
];

const multiNodes: TreeNode[] = [
  { key: 'm1', label: '多选一' },
  { key: 'm2', label: '多选二' },
  { key: 'm3', label: '多选三' },
];

const checkNodes: TreeNode[] = [
  {
    key: 'p1',
    label: '父一',
    children: [
      { key: 'c1', label: '子一' },
      { key: 'c2', label: '子二' },
      { key: 'c-disabled', label: '禁用子项', disabled: true },
    ],
  },
  {
    key: 'p2',
    label: '父二',
    children: [
      { key: 'c3', label: '子三' },
      { key: 'c4', label: '子四' },
    ],
  },
  {
    key: 'locked-parent',
    label: '禁用父',
    disabled: true,
    children: [{ key: 'locked-leaf', label: '禁用叶' }],
  },
];

const strictNodes: TreeNode[] = [
  {
    key: 'sp1',
    label: '独立父',
    children: [
      { key: 'sc1', label: '独立子一' },
      { key: 'sc2', label: '独立子二' },
    ],
  },
];

const ctrlNodes: TreeNode[] = [
  {
    key: 'croot',
    label: '受控根',
    children: [
      { key: 'c-a', label: '受控节点一' },
      { key: 'c-b', label: '受控节点二' },
    ],
  },
];

const ctrlCheckNodes: TreeNode[] = [
  {
    key: 'ck-parent',
    label: '受控父',
    children: [
      { key: 'ck1', label: '受控子一' },
      { key: 'ck2', label: '受控子二' },
    ],
  },
];

const selectNodes: TreeNode[] = [
  { key: 'os1', label: '随选一' },
  { key: 'os2', label: '随选二' },
];

const singleTree = ref<TreeExpose | null>(null);
const checkTree = ref<TreeExpose | null>(null);

const singleExpandedLog = ref('root');
const singleSelectedLog = ref('');
const multiLog = ref('m2');
const checkLog = ref('');
const checkEventLog = ref('');
const strictLog = ref('');
const selectLog = ref('');

const ctrlExpanded = ref(['croot']);
const ctrlSelected = ref('c-a');
const ctrlSelectedKeys = ref<string[]>(['m1']);
const ctrlChecked = ref<string[]>(['ck1']);
const strictKeys = ref<string[]>([]);

const onSingleExpanded = (keys: string[]): void => {
  singleExpandedLog.value = keys.join(',');
};

const onSingleSelected = (key: string): void => {
  singleSelectedLog.value = key;
};

const onMultiSelected = (keys: string[]): void => {
  multiLog.value = keys.join(',');
};

const onCheckKeys = (keys: string[]): void => {
  checkLog.value = keys.join(',');
};

const onCheckChange = (keys: string[], node: TreeNode): void => {
  checkLog.value = keys.join(',');
  checkEventLog.value = node.label;
};

const onStrictChange = (keys: string[]): void => {
  strictKeys.value = keys;
  strictLog.value = keys.join(',');
};

const onStrictCheck = (keys: string[], node: TreeNode): void => {
  strictLog.value = `${keys.join(',')}|${node.label}`;
};

const onSelectNode = (key: string): void => {
  selectLog.value = key;
};
</script>

<template>
  <div id="tree-coverage" class="demo-stack">
    <section class="demo-section">
      <h2>单选覆盖</h2>
      <UTree
        ref="singleTree"
        :nodes="singleNodes"
        :default-expanded-keys="['root']"
        label="单选覆盖"
        @update:expanded-keys="onSingleExpanded"
        @update:selected-key="onSingleSelected"
      />
      <p id="tree-single-log">展开：{{ singleExpandedLog }}；选中：{{ singleSelectedLog }}</p>
      <div class="demo-actions">
        <button id="tree-expand-all" type="button" @click="singleTree?.expandAll()">
          展开全部
        </button>
        <button id="tree-collapse-all" type="button" @click="singleTree?.collapseAll()">
          收起全部
        </button>
        <button id="tree-toggle-nested" type="button" @click="singleTree?.toggle('branch-x')">
          切换嵌套节点
        </button>
        <button id="tree-toggle-missing" type="button" @click="singleTree?.toggle('missing')">
          切换不存在节点
        </button>
        <button id="tree-toggle-leaf" type="button" @click="singleTree?.toggle('a')">
          切换叶子
        </button>
        <button id="tree-toggle-disabled" type="button" @click="singleTree?.toggle('locked')">
          切换禁用分支
        </button>
        <button id="tree-focus" type="button" @click="singleTree?.focus()">聚焦树</button>
      </div>
    </section>

    <section class="demo-section">
      <h2>多选覆盖</h2>
      <UTree
        :nodes="multiNodes"
        multiple
        :default-selected-keys="['m2']"
        label="多选覆盖"
        @update:selected-keys="onMultiSelected"
      />
      <p id="tree-multi-log">{{ multiLog }}</p>
    </section>

    <section class="demo-section">
      <h2>复选覆盖</h2>
      <UTree
        ref="checkTree"
        :nodes="checkNodes"
        checkable
        default-expand-all
        label="复选覆盖"
        @update:checked-keys="onCheckKeys"
        @check-change="onCheckChange"
      />
      <p id="tree-check-log">勾选：{{ checkLog }}；事件：{{ checkEventLog }}</p>
      <div class="demo-actions">
        <button
          id="tree-check-disabled"
          type="button"
          @click="checkTree?.toggleCheck('locked-parent', true)"
        >
          勾选禁用节点
        </button>
        <button
          id="tree-check-missing"
          type="button"
          @click="checkTree?.toggleCheck('missing', true)"
        >
          勾选不存在节点
        </button>
        <button id="tree-check-default" type="button" @click="checkTree?.toggleCheck('c3')">
          切换节点三
        </button>
        <button id="tree-check-value" type="button" @click="checkTree?.toggleCheck('c3', false)">
          取消节点三
        </button>
        <button id="tree-check-nested" type="button" @click="checkTree?.toggleCheck('c4', true)">
          勾选嵌套节点四
        </button>
      </div>
    </section>

    <section class="demo-section">
      <h2>独立勾选覆盖</h2>
      <UTree
        :nodes="strictNodes"
        checkable
        check-strictly
        default-expand-all
        label="独立复选覆盖"
        @update:checked-keys="onStrictChange"
        @check-change="onStrictCheck"
      />
      <p id="tree-strict-log">{{ strictLog }}（{{ strictKeys.join(',') }}）</p>
    </section>

    <section class="demo-section">
      <h2>随选勾选覆盖</h2>
      <UTree
        :nodes="selectNodes"
        checkable
        check-on-select
        class="demo-tree"
        label="随选勾选覆盖"
        @select="onSelectNode"
      />
      <p id="tree-select-log">{{ selectLog }}</p>
    </section>

    <section class="demo-section">
      <h2>受控覆盖</h2>
      <UTree
        v-model:expanded-keys="ctrlExpanded"
        v-model:selected-key="ctrlSelected"
        :nodes="ctrlNodes"
        label="受控单选覆盖"
      />
      <p id="tree-ctrl-single-log">{{ ctrlExpanded.join(',') }}|{{ ctrlSelected }}</p>
      <div class="demo-actions">
        <button id="tree-set-ctrl-expanded" type="button" @click="ctrlExpanded = []">
          收起受控树
        </button>
        <button id="tree-set-ctrl-selected" type="button" @click="ctrlSelected = 'c-b'">
          选中受控节点二
        </button>
      </div>
      <UTree
        v-model:selected-keys="ctrlSelectedKeys"
        :nodes="multiNodes"
        multiple
        class="demo-tree"
        label="受控多选覆盖"
      />
      <p id="tree-ctrl-multi-log">{{ ctrlSelectedKeys.join(',') }}</p>
      <button id="tree-set-ctrl-multi" type="button" @click="ctrlSelectedKeys = ['m3']">
        外部多选节点三
      </button>
      <UTree
        v-model:checked-keys="ctrlChecked"
        :nodes="ctrlCheckNodes"
        checkable
        default-expand-all
        label="受控复选覆盖"
      />
      <p id="tree-ctrl-check-log">{{ ctrlChecked.join(',') }}</p>
      <button id="tree-set-ctrl-checked" type="button" @click="ctrlChecked = ['ck2']">
        外部勾选节点二
      </button>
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

.demo-section h2 {
  margin: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
