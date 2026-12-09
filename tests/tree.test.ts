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

  it('默认展开与默认选中', () => {
    const wrapper = mount(UTree, {
      props: { nodes, defaultExpandedKeys: ['root'], defaultSelectedKey: 'child' },
    });
    expect(wrapper.findAll('[role="treeitem"]')).toHaveLength(2);
    expect(wrapper.findAll('[role="treeitem"]')[1]!.attributes('aria-selected')).toBe('true');
  });

  it('选择节点发出 selectedKey 与 select', async () => {
    const wrapper = mount(UTree, {
      props: { nodes, defaultExpandedKeys: ['root'] },
    });
    await wrapper.findAll('.u-tree__label')[1]!.trigger('click');
    expect(wrapper.emitted('update:selectedKey')?.[0]).toEqual(['child']);
    expect(wrapper.emitted('select')?.[0]).toEqual(['child']);
  });

  it('复选父子联动与独立勾选', async () => {
    const cascade = mount(UTree, {
      props: { nodes, checkable: true, defaultExpandAll: true },
    });
    const inputs = () => cascade.findAll('input[type="checkbox"]');
    await inputs()[0]!.setValue(true);
    expect(cascade.emitted('update:checkedKeys')?.at(-1)?.[0]).toEqual(
      expect.arrayContaining(['root', 'child']),
    );

    const strict = mount(UTree, {
      props: { nodes, checkable: true, checkStrictly: true, defaultExpandAll: true },
    });
    await strict.findAll('input[type="checkbox"]')[0]!.setValue(true);
    expect(strict.emitted('update:checkedKeys')?.[0]).toEqual([['root']]);
  });

  it('多选切换 selectedKeys', async () => {
    const wrapper = mount(UTree, {
      props: { nodes, multiple: true, defaultExpandedKeys: ['root'] },
    });
    const labels = wrapper.findAll('.u-tree__label');
    await labels[1]!.trigger('click');
    expect(wrapper.emitted('update:selectedKeys')?.[0]).toEqual([['child']]);
    await wrapper.setProps({ selectedKeys: ['child'] });
    await labels[1]!.trigger('click');
    expect(wrapper.emitted('update:selectedKeys')?.at(-1)).toEqual([[]]);
  });

  it('checkOnSelect 点击标签切换勾选', async () => {
    const wrapper = mount(UTree, {
      props: { nodes, checkable: true, checkOnSelect: true, defaultExpandedKeys: ['root'] },
    });
    await wrapper.findAll('.u-tree__label')[0]!.trigger('click');
    expect(wrapper.emitted('update:checkedKeys')?.[0]?.[0]).toEqual(
      expect.arrayContaining(['root', 'child']),
    );
  });

  it('暴露展开、收起与聚焦方法', async () => {
    const wrapper = mount(UTree, { props: { nodes } });
    const vm = wrapper.vm as unknown as {
      expandAll: () => void;
      collapseAll: () => void;
      root: HTMLElement | null;
    };
    vm.expandAll();
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('update:expandedKeys')?.at(-1)).toEqual([['root']]);
    vm.collapseAll();
    expect(wrapper.emitted('update:expandedKeys')?.at(-1)).toEqual([[]]);
    expect(vm.root).toBe(wrapper.find('.u-tree').element);
  });

  it('键盘 Enter 选择节点', async () => {
    const wrapper = mount(UTree, { props: { nodes } });
    await wrapper.findAll('[role="treeitem"]')[0]!.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('select')?.[0]).toEqual(['root']);
  });

  it('空态与自定义节点插槽', () => {
    const empty = mount(UTree, {
      props: { nodes: [], emptyText: '暂无节点' },
    });
    expect(empty.find('.u-tree__empty').text()).toBe('暂无节点');

    const custom = mount(UTree, {
      props: { nodes },
      slots: { node: ({ node }: { node: { label: string } }) => `自定义 ${node.label}` },
    });
    expect(custom.find('.u-tree__label').text()).toBe('自定义 根');
  });
});
