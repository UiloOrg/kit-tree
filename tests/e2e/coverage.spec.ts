import { expect, test, type Locator } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const treeItem = (tree: Locator, label: string): Locator =>
  tree.getByRole('button', { name: label, exact: true }).locator('..');

test('tree：补全展开、选择、复选与受控分支', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const basicTree = page.getByRole('tree', { name: '项目文件' });
  await expect(basicTree.locator('[role="treeitem"]')).toHaveCount(7);
  await basicTree.getByRole('button', { name: 'docs', exact: true }).click();
  await expect(treeItem(basicTree, 'docs')).toHaveAttribute('aria-selected', 'true');
  await basicTree.getByRole('button', { name: 'docs', exact: true }).click();
  await expect(treeItem(basicTree, 'docs')).toHaveAttribute('aria-selected', 'true');

  const scope = page.locator('#tree-coverage');
  const single = scope.getByRole('tree', { name: '单选覆盖', exact: true });
  await single.getByRole('button', { name: '不可选节点', exact: true }).click();
  await expect(treeItem(single, '不可选节点')).toHaveAttribute('aria-selected', 'false');
  await single.getByRole('button', { name: '不可选分支', exact: true }).click();
  await expect(single.getByRole('button', { name: '不可选分支子项', exact: true })).toBeVisible();
  await single.getByRole('button', { name: '不可选分支', exact: true }).click();
  await expect(single.getByRole('button', { name: '不可选分支子项', exact: true })).toHaveCount(0);

  await single.getByRole('button', { name: '节点 A', exact: true }).click();
  await expect(treeItem(single, '节点 A')).toHaveAttribute('aria-selected', 'true');
  await expect(scope.locator('#tree-single-log')).toContainText('选中：a');

  await scope.locator('#tree-toggle-nested').click();
  await expect(single.getByRole('button', { name: '深层 X', exact: true })).toBeVisible();
  await scope.locator('#tree-toggle-missing').click();
  await scope.locator('#tree-toggle-leaf').click();
  await scope.locator('#tree-toggle-disabled').click();
  await expect(single.getByRole('button', { name: '禁用子项', exact: true })).toHaveCount(0);

  await scope.locator('#tree-expand-all').click();
  await expect(single.getByRole('button', { name: '深层 X', exact: true })).toBeVisible();
  await expect(single.getByRole('button', { name: '禁用子项', exact: true })).toBeVisible();
  await expect(scope.locator('#tree-single-log')).toContainText('branch-x');

  await scope.locator('#tree-collapse-all').click();
  await expect(single.locator('[role="treeitem"]')).toHaveCount(3);
  await scope.locator('#tree-focus').click();
  await expect(treeItem(single, '根节点')).toBeFocused();
  await captureStep(page, testInfo, '01-tree-single', { selector: '#tree-coverage' });

  const multi = scope.getByRole('tree', { name: '多选覆盖', exact: true });
  await expect(treeItem(multi, '多选二')).toHaveAttribute('tabindex', '0');
  await expect(treeItem(multi, '多选二')).toHaveAttribute('aria-selected', 'true');
  await multi.getByRole('button', { name: '多选一', exact: true }).click();
  await expect(scope.locator('#tree-multi-log')).toHaveText('m2,m1');
  await expect(treeItem(multi, '多选一')).toHaveAttribute('aria-selected', 'true');
  await multi.getByRole('button', { name: '多选一', exact: true }).click();
  await expect(scope.locator('#tree-multi-log')).toHaveText('m2');
  await expect(treeItem(multi, '多选一')).toHaveAttribute('aria-selected', 'false');

  const ctrlMulti = scope.getByRole('tree', { name: '受控多选覆盖', exact: true });
  await ctrlMulti.getByRole('button', { name: '多选二', exact: true }).click();
  await expect(scope.locator('#tree-ctrl-multi-log')).toHaveText('m1,m2');
  await expect(treeItem(ctrlMulti, '多选二')).toHaveAttribute('aria-selected', 'true');
  await scope.locator('#tree-set-ctrl-multi').click();
  await expect(scope.locator('#tree-ctrl-multi-log')).toHaveText('m3');
  await expect(treeItem(ctrlMulti, '多选三')).toHaveAttribute('aria-selected', 'true');

  const selectTree = scope.getByRole('tree', { name: '随选勾选覆盖', exact: true });
  await selectTree.getByRole('button', { name: '随选一', exact: true }).click();
  await expect(scope.locator('#tree-select-log')).toHaveText('os1');
  await expect(treeItem(selectTree, '随选一').locator('.u-tree__check input')).toBeChecked();
  await selectTree.getByRole('button', { name: '随选一', exact: true }).click();
  await expect(treeItem(selectTree, '随选一').locator('.u-tree__check input')).not.toBeChecked();

  const ctrlSingle = scope.getByRole('tree', { name: '受控单选覆盖', exact: true });
  await scope.locator('#tree-set-ctrl-expanded').click();
  await expect(scope.locator('#tree-ctrl-single-log')).toHaveText('|c-a');
  await scope.locator('#tree-set-ctrl-selected').click();
  await expect(scope.locator('#tree-ctrl-single-log')).toHaveText('|c-b');
  await ctrlSingle.locator('.u-tree__toggle').first().click();
  await expect(scope.locator('#tree-ctrl-single-log')).toHaveText('croot|c-b');
  await ctrlSingle.getByRole('button', { name: '受控节点一', exact: true }).click();
  await expect(scope.locator('#tree-ctrl-single-log')).toHaveText('croot|c-a');

  const ctrlCheck = scope.getByRole('tree', { name: '受控复选覆盖', exact: true });
  await treeItem(ctrlCheck, '受控子二').locator('.u-tree__check .u-checkbox').click();
  await expect(scope.locator('#tree-ctrl-check-log')).toContainText('ck1');
  await expect(scope.locator('#tree-ctrl-check-log')).toContainText('ck2');
  await expect(treeItem(ctrlCheck, '受控子二').locator('.u-tree__check input')).toBeChecked();
  await scope.locator('#tree-set-ctrl-checked').click();
  await expect(scope.locator('#tree-ctrl-check-log')).toHaveText('ck2');
  await expect(treeItem(ctrlCheck, '受控子一').locator('.u-tree__check input')).not.toBeChecked();

  await captureStep(page, testInfo, '02-tree-controlled', { selector: '#tree-coverage' });
  expect(errors).toEqual([]);
});

test('tree：级联勾选、独立勾选与勾选事件', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const scope = page.locator('#tree-coverage');
  const check = scope.getByRole('tree', { name: '复选覆盖', exact: true });
  const childCheckbox = (label: string): Locator =>
    treeItem(check, label).locator('.u-tree__check .u-checkbox');
  const childInput = (label: string): Locator =>
    treeItem(check, label).locator('.u-tree__check input');

  await childCheckbox('子一').click();
  await expect(childInput('子一')).toBeChecked();
  await expect(childInput('父一')).toHaveJSProperty('indeterminate', true);
  await expect(scope.locator('#tree-check-log')).toContainText('c1');
  await expect(scope.locator('#tree-check-log')).toContainText('事件：子一');

  await childCheckbox('子二').click();
  await expect(childInput('父一')).toBeChecked();
  await expect(scope.locator('#tree-check-log')).toContainText('c2');
  await expect(scope.locator('#tree-check-log')).toContainText('事件：子二');

  await childCheckbox('父一').click();
  await expect(childInput('子一')).not.toBeChecked();
  await expect(childInput('子二')).not.toBeChecked();
  await expect(childInput('父一')).not.toBeChecked();

  await childCheckbox('父一').click();
  await expect(childInput('子一')).toBeChecked();
  await expect(childInput('子二')).toBeChecked();
  await expect(childInput('父一')).toBeChecked();

  await scope.locator('#tree-check-disabled').click();
  await scope.locator('#tree-check-missing').click();
  await scope.locator('#tree-check-default').click();
  await expect(childInput('子三')).toBeChecked();
  await expect(scope.locator('#tree-check-log')).toContainText('事件：子三');
  await scope.locator('#tree-check-nested').click();
  await expect(childInput('子四')).toBeChecked();
  await expect(scope.locator('#tree-check-log')).toContainText('p2');
  await expect(scope.locator('#tree-check-log')).toContainText('事件：子四');
  await scope.locator('#tree-check-value').click();
  await expect(childInput('子三')).not.toBeChecked();
  await expect(childInput('子四')).toBeChecked();
  await captureStep(page, testInfo, '03-tree-check', { selector: '#tree-coverage' });

  const strict = scope.getByRole('tree', { name: '独立复选覆盖', exact: true });
  const strictCheckbox = (label: string): Locator =>
    treeItem(strict, label).locator('.u-tree__check .u-checkbox');
  const strictInput = (label: string): Locator =>
    treeItem(strict, label).locator('.u-tree__check input');
  await strictCheckbox('独立父').click();
  await expect(strictInput('独立父')).toBeChecked();
  await expect(strictInput('独立子一')).not.toBeChecked();
  await expect(scope.locator('#tree-strict-log')).toContainText('sp1');
  await expect(scope.locator('#tree-strict-log')).toContainText('独立父');
  await strictCheckbox('独立子一').click();
  await expect(strictInput('独立子一')).toBeChecked();
  await expect(scope.locator('#tree-strict-log')).toContainText('sc1');
  await strictCheckbox('独立父').click();
  await expect(strictInput('独立父')).not.toBeChecked();
  await expect(strictInput('独立子一')).toBeChecked();

  await captureStep(page, testInfo, '04-tree-strict', { selector: '#tree-coverage' });
  expect(errors).toEqual([]);
});

test('tree：键盘导航、展开收起与勾选选择', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const scope = page.locator('#tree-coverage');
  const tree = scope.getByRole('tree', { name: '单选覆盖', exact: true });
  const root = treeItem(tree, '根节点');
  const nodeA = treeItem(tree, '节点 A');
  const nodeB = treeItem(tree, '禁用节点');
  const nodeC = treeItem(tree, '节点 C');
  const branchX = treeItem(tree, '分支 X');
  const deepX = treeItem(tree, '深层 X');
  const fixedRoot = treeItem(tree, '不可选根节点');

  await root.focus();
  await page.keyboard.press('ArrowDown');
  await expect(nodeA).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(root).toBeFocused();
  await page.keyboard.press('End');
  await expect(fixedRoot).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(fixedRoot).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(fixedRoot).toBeFocused();
  await page.keyboard.press('Home');
  await expect(root).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(nodeA).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(root).toBeFocused();

  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(nodeB).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(nodeC).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(branchX).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(deepX).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(deepX).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(branchX).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(deepX).toHaveCount(0);

  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(nodeB).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(nodeB).toHaveAttribute('aria-selected', 'false');
  await page.keyboard.press('ArrowUp');
  await expect(nodeA).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(nodeA).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(nodeC).toBeFocused();
  await page.keyboard.press('Space');
  await expect(nodeC).toHaveAttribute('aria-selected', 'true');

  await captureStep(page, testInfo, '05-tree-keyboard', { selector: '#tree-coverage' });
  expect(errors).toEqual([]);
});
