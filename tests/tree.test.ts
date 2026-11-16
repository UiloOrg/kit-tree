import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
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

  it('展开按钮使用内置本地化名称', () => {
    const collapsed = mount(UTree, { props: { nodes } });
    expect(collapsed.find('.u-tree__toggle').attributes('aria-label')).toBe('展开');

    const expanded = mount(UTree, { props: { nodes, expandedKeys: ['root'] } });
    expect(expanded.find('.u-tree__toggle').attributes('aria-label')).toBe('收起');

    const en = mount(UiloConfigProvider, {
      props: { config: { locale: enUS, localeName: 'en-US' } },
      slots: { default: () => h(UTree, { nodes }) },
    });
    expect(en.find('.u-tree__toggle').attributes('aria-label')).toBe('Expand');
  });

  it('点击展开切换键集合', async () => {
    const wrapper = mount(UTree, { props: { nodes } });
    await wrapper.find('.u-tree__toggle').trigger('click');
    expect(wrapper.emitted('update:expandedKeys')?.[0]).toEqual([['root']]);
  });
});
