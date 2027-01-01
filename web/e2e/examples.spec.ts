// Batch insert and seeded random examples.
import { drawnNodeIds, expect, expectReady, expectStepMatchesFrame, open, replay, setSpeed, test, type Request } from './support';

test('batch insert sends one request at a time and applies all results', async ({ page }) => {
  await open(page, 'bst');
  await setSpeed(page, '4');
  await page.locator('#batch-values').fill('5, 3, 8, 3');
  await page.getByRole('button', { name: 'Insert all' }).click();
  await expectReady(page); // played to the end
  expect(await page.locator('.history-list .history-request').allTextContents()).toEqual([
    'insert 5', 'insert 3', 'insert 8', 'insert 3',
  ]);
  // The repeated 3 was rejected by C++ and recorded as an error step.
  await expect(page.locator('.history-list li').last()).toHaveClass(/error/);

  const requests: Request[] = [5, 3, 8, 1, 4].map((value) => ({ op: 'insert', value }));
  const responses = await replay(page, requests);
  const last = responses.at(-1)!;
  await expectStepMatchesFrame(page, last.frame);
});

test('an invalid batch is refused before any request is sent', async ({ page }) => {
  await open(page, 'stack');
  await page.locator('#batch-values').fill('1, two, 3');
  await page.getByRole('button', { name: 'Push' }).click();
  await expect(page.getByRole('alert')).toHaveText('Values must be whole numbers separated by commas.');
  expect(await page.locator('.history-list .history-request').allTextContents()).toEqual(['clear']);
  expect(await drawnNodeIds(page)).toEqual([]);
});

test('seeded random inserts add the requested number of nodes', async ({ page }) => {
  await open(page, 'bst');
  await setSpeed(page, '4');
  await page.locator('#random-count').fill('12');
  await page.getByRole('button', { name: 'Insert random' }).click();
  await expectReady(page);
  expect(await page.locator('.history-list .history-request').allTextContents()).toHaveLength(12);
  expect(await drawnNodeIds(page)).toHaveLength(12);
});

test('build() clears the structure before inserting the batch', async ({ page }) => {
  await open(page, 'stack');
  await setSpeed(page, '4');
  await page.locator('#batch-values').fill('1, 2');
  await page.getByRole('button', { name: 'Push' }).click();
  await expectReady(page);
  expect(await page.locator('.history-list .history-request').allTextContents()).toEqual(['clear', 'push 1', 'push 2']);
  expect(await drawnNodeIds(page)).toHaveLength(2);
});

test('batch insert continues after a rejected value', async ({ page }) => {
  await open(page, 'bst');
  await setSpeed(page, '4');
  await page.locator('#batch-values').fill('5, 5, 6');
  await page.getByRole('button', { name: 'Insert all' }).click();
  await expectReady(page);
  expect(await page.locator('.history-list .history-request').allTextContents()).toEqual(['insert 5', 'insert 5', 'insert 6']);
  expect(await drawnNodeIds(page)).toHaveLength(2);
});


test('stack, queue and linked list presets run their example operations', async ({ page }) => {
  const cases = [
    { structure: 'stack', preset: 'Push three, then pop', lastRequest: 'pop', values: ['20', '10'] },
    { structure: 'queue', preset: 'Enqueue three, then dequeue', lastRequest: 'dequeue', values: ['20', '30'] },
    { structure: 'list', preset: 'Build a list, then reverse it', lastRequest: 'reverse', values: ['30', '20', '10'] },
  ];
  for (const { structure, preset, lastRequest, values } of cases) {
    await open(page, structure);
    await setSpeed(page, '4');
    await page.getByLabel('Preset', { exact: true }).selectOption({ label: preset });
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await expectReady(page);
    await expect(page.locator('.history-list .history-request').last()).toHaveText(lastRequest);
    // The values in order from the entry pointer, so the reversed order is checked too.
    await page.locator('details.text-view summary').click();
    const items = await page.locator('details.text-view .text-chain li').allTextContents();
    expect(items.map((item) => item.split(' ')[0])).toEqual(values);
  }
});
