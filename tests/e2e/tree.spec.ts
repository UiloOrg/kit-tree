import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('tree：展开、受控选择、复选与空态', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  await expect(page.locator('#app [role="treeitem"]')).toHaveCount(7);
  await expect(page.locator('#app [role="treeitem"][aria-selected="true"]')).toHaveCount(1);
  await captureStep(page, testInfo, '01-entry');

  const controlled = page.locator('#controlled');
  await controlled.locator('.u-tree__label').filter({ hasText: '成员' }).click();
  await expect(controlled.locator('.demo-hint')).toContainText('成员');
  await controlled.locator('.u-tree__toggle').first().click();
  await expect(controlled.locator('.u-tree__item')).toHaveCount(2);
  await captureStep(page, testInfo, '02-controlled');

  const checkable = page.locator('#checkable');
  await expect(checkable.locator('.u-tree__check input')).not.toHaveCount(0);
  await captureStep(page, testInfo, '03-checkable');

  const states = page.locator('#states');
  await expect(states.locator('.demo-count')).toHaveCount(1);
  await expect(states.locator('.demo-empty')).toContainText('还没有节点');
  await captureStep(page, testInfo, '04-states');

  expect(errors).toEqual([]);
});
