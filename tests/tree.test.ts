import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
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

  it('受控展开、选中与勾选键随 props 更新', async () => {
    const wrapper = mount(UTree, { props: { nodes, checkable: true } });
    await wrapper.setProps({ expandedKeys: ['root'] });
    expect(wrapper.findAll('[role="treeitem"]')).toHaveLength(2);

    await wrapper.setProps({ selectedKey: 'child' });
    expect(wrapper.findAll('[role="treeitem"]')[1]!.attributes('aria-selected')).toBe('true');

    await wrapper.setProps({ checkedKeys: ['child'] });
    const childInput = wrapper.findAll('input[type="checkbox"]')[1]!;
    expect((childInput.element as HTMLInputElement).checked).toBe(true);
  });

  it('暴露方法按 key 切换节点展开与勾选', async () => {
    const wrapper = mount(UTree, { props: { nodes, checkable: true } });
    const vm = wrapper.vm as unknown as {
      toggle: (key: string) => void;
      toggleCheck: (key: string, value?: boolean) => void;
    };

    vm.toggle('root');
    await nextTick();
    expect(wrapper.emitted('update:expandedKeys')?.at(-1)).toEqual([['root']]);
    expect(wrapper.findAll('[role="treeitem"]')).toHaveLength(2);

    vm.toggleCheck('child', true);
    await nextTick();
    expect(wrapper.emitted('update:checkedKeys')?.at(-1)?.[0]).toEqual(
      expect.arrayContaining(['root', 'child']),
    );

    vm.toggle('missing');
    vm.toggleCheck('missing', true);
    await nextTick();
    expect(wrapper.emitted('update:checkedKeys')).toHaveLength(1);
  });

  it('键盘导航、展开收起与选择', async () => {
    const wrapper = mount(UTree, { props: { nodes, defaultExpandedKeys: ['root'] } });
    const items = () => wrapper.findAll('[role="treeitem"]');

    await items()[0]!.trigger('focusin');
    expect(items()[0]!.attributes('tabindex')).toBe('0');

    await items()[0]!.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();
    expect(items()[1]!.attributes('tabindex')).toBe('0');

    await items()[1]!.trigger('keydown', { key: 'ArrowDown' });
    await items()[1]!.trigger('keydown', { key: 'ArrowUp' });
    await nextTick();
    expect(items()[0]!.attributes('tabindex')).toBe('0');

    await items()[0]!.trigger('keydown', { key: 'End' });
    await nextTick();
    expect(items()[1]!.attributes('tabindex')).toBe('0');

    await items()[1]!.trigger('keydown', { key: 'Home' });
    await nextTick();
    expect(items()[0]!.attributes('tabindex')).toBe('0');

    await items()[0]!.trigger('keydown', { key: 'ArrowLeft' });
    await nextTick();
    expect(items()).toHaveLength(1);
    expect(wrapper.emitted('update:expandedKeys')?.at(-1)).toEqual([[]]);

    await items()[0]!.trigger('keydown', { key: 'ArrowRight' });
    await nextTick();
    expect(items()).toHaveLength(2);
    expect(wrapper.emitted('update:expandedKeys')?.at(-1)).toEqual([['root']]);

    await items()[0]!.trigger('keydown', { key: 'ArrowRight' });
    await nextTick();
    expect(items()[1]!.attributes('tabindex')).toBe('0');

    await items()[1]!.trigger('keydown', { key: 'ArrowRight' });
    await nextTick();
    expect(items()[1]!.attributes('tabindex')).toBe('0');

    await items()[1]!.trigger('keydown', { key: 'ArrowLeft' });
    await nextTick();
    expect(items()[0]!.attributes('tabindex')).toBe('0');

    await items()[0]!.trigger('keydown', { key: ' ' });
    expect(wrapper.emitted('select')?.at(-1)).toEqual(['root']);
  });

  it('取消勾选子节点时同步取消父节点', async () => {
    const wrapper = mount(UTree, {
      props: {
        nodes,
        checkable: true,
        defaultExpandAll: true,
        defaultCheckedKeys: ['root', 'child'],
      },
    });
    await wrapper.findAll('input[type="checkbox"]')[1]!.setValue(false);
    expect(wrapper.emitted('update:checkedKeys')?.at(-1)?.[0]).toEqual([]);
  });

  it('渲染节点图标', () => {
    const wrapper = mount(UTree, {
      props: { nodes: [{ key: 'icon', label: '图标', icon: '★' }] },
    });
    expect(wrapper.find('.u-tree__icon').text()).toBe('★');
  });
});
