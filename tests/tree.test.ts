import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UTree } from '../src';

const nodes = [
  {
    key: 'root',
    label: '根',
    children: [{ key: 'child', label: '子' }],
  },
];

describe('UTree', () => {
  it('展开后显示子节点', () => {
    const wrapper = mount(UTree, { props: { nodes, expandedKeys: ['root'] } });
    expect(wrapper.findAll('[role="treeitem"]')).toHaveLength(2);
  });

  it('点击展开切换键集合', async () => {
    const wrapper = mount(UTree, { props: { nodes } });
    await wrapper.find('.u-tree__toggle').trigger('click');
    expect(wrapper.emitted('update:expandedKeys')?.[0]).toEqual([['root']]);
  });
});
