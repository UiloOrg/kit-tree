import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UTree',
      slug: 'tree',
      siteId: 'kit',
      sitePath: 'components/tree',
      category: { 'zh-CN': '数据', 'en-US': 'Data' },
      since: '0.1.0',
      examplesOrder: ['BasicDemo', 'ControlledDemo', 'CheckableDemo', 'StatesDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
