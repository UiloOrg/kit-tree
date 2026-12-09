import { expect, test } from '@playwright/test';

import {
  captureFor,
  checkLayout,
  checkSpecial,
  checkTouchAndFont,
  hasFontAudit,
  hasSpecialAudit,
  hasTouchAudit,
  openMobilePage,
} from '../../../../../tests/mobile/audit';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端 · 布局：无横向溢出', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await checkLayout(expect, page, 'tree');
  const metrics = await page.evaluate(() => {
    const label = document.querySelector<HTMLElement>('.u-tree__label');
    const item = document.querySelector<HTMLElement>('.u-tree__item');
    return {
      font: label ? Number.parseFloat(getComputedStyle(label).fontSize) : 0,
      height: item?.getBoundingClientRect().height ?? 0,
    };
  });
  expect(metrics.font).toBeGreaterThanOrEqual(16);
  expect(metrics.height).toBeGreaterThanOrEqual(48);
  await captureFor(page, testInfo, '.u-tree', '01-layout');
});

test('移动端 · 触控与输入字号：≥44px / ≥16px', async ({ page }, testInfo) => {
  test.skip(!hasTouchAudit('tree') && !hasFontAudit('tree'), '该组件不包含可交互控件或输入');
  await openMobilePage(expect, page);
  await checkTouchAndFont(expect, page, 'tree');
  await captureFor(page, testInfo, '.u-tree', '02-touch');
});

test('移动端 · 组件专项行为', async ({ page }, testInfo) => {
  test.skip(!hasSpecialAudit('tree'), '该组件无移动端专项行为');
  await openMobilePage(expect, page);
  await checkSpecial(expect, page, 'tree');
  await captureFor(page, testInfo, '.u-tree', '03-special');
});
