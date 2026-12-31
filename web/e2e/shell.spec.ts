// The application shell: the sidebar that can be hidden, the drawer on a
// phone, browser history and tab titles, the visible wording, and that the
// analytics container is never loaded on localhost.
import { expect, expectReady, open, statusLine, test } from './support';

test('the sidebar hides and shows with its button and Ctrl+B, and the choice is remembered', { tag: '@smoke' }, async ({ page }) => {
  await open(page, 'stack');
  const nav = page.locator('#structure-nav');
  const toggle = page.locator('.sidebar-toggle');
  const stageWidth = async () => (await page.locator('.stage').boundingBox())!.width;
  await expect(nav).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const narrower = await stageWidth();

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(nav).toBeHidden();
  await expect.poll(stageWidth).toBeGreaterThan(narrower + 150); // the page takes the room

  await page.reload();
  await expect(statusLine(page)).toContainText('Ready');
  await expect(nav).toBeHidden(); // remembered

  await page.locator('.workspace h2').click(); // focus outside any text box (the title is a link)
  await page.keyboard.press('Control+b');
  await expect(nav).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Control+b');
  await expect(nav).toBeHidden();

  // Typing in a box never toggles it.
  await page.locator('#stack-value').click();
  await page.keyboard.press('Control+b');
  await expect(nav).toBeHidden();
});

test('? opens the keyboard shortcuts and scrolls to them, but types in a text box', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 500 });
  await open(page, 'stack');
  const shortcuts = page.locator('details.shortcuts');
  await expect(shortcuts).not.toHaveAttribute('open');
  await expect(shortcuts).not.toBeInViewport();

  await page.locator('#stack-value').click();
  await page.keyboard.press('?');
  await expect(shortcuts).not.toHaveAttribute('open');

  await page.keyboard.press('Escape');
  await page.keyboard.press('?');
  await expect(shortcuts).toHaveAttribute('open');
  await expect(shortcuts.locator('dt', { hasText: '?' })).toBeInViewport();
  await page.keyboard.press('?'); // it opens the list, and never closes it
  await expect(shortcuts).toHaveAttribute('open');
});

test('phone: the structure list is a drawer that closes after choosing', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, 'stack');
  const nav = page.locator('#structure-nav');
  await expect(nav).toBeHidden();
  await page.locator('.sidebar-toggle').click();
  await expect(nav).toBeVisible();
  await nav.locator('button', { hasText: 'Hash table' }).click();
  await expect(nav).toBeHidden();
  await expect(page.locator('.workspace h2')).toHaveText('Hash table (separate chaining)');
  // Esc and the backdrop close it too.
  await page.locator('.sidebar-toggle').click();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await page.locator('.sidebar-toggle').click();
  await page.locator('.drawer-backdrop').click({ position: { x: 370, y: 400 } });
  await expect(nav).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('Back and Forward move between pages, and the tab title names the page', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle('DSLab · Data structure visualizer');
  await page.locator('.home .card', { hasText: 'AVL tree' }).click();
  await expectReady(page);
  await expect(page).toHaveTitle('AVL tree · DSLab');
  await page.locator('#structure-nav button', { hasText: 'Min-heap' }).click();
  await expect(page).toHaveTitle('Min-heap · DSLab');
  await page.goBack();
  await expect(page).toHaveTitle('AVL tree · DSLab');
  await expect(page.locator('.workspace h2')).toHaveText('AVL tree');
  await page.goBack();
  await expect(page.locator('.home .hero')).toBeVisible();
  await page.goForward();
  await expect(page.locator('.workspace h2')).toHaveText('AVL tree');
});

test('the visible text never mentions C++, and no analytics request is made on localhost', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (request) => {
    if (!request.url().startsWith('http://localhost')) external.push(request.url());
  });
  await page.goto('./');
  await expect(page.locator('.home .card')).toHaveCount(14);
  expect(await page.locator('body').innerText()).not.toContain('C++');
  await open(page, 'redBlack');
  expect(await page.locator('body').innerText()).not.toContain('C++');
  expect(external).toEqual([]);
  expect(await page.evaluate(() => 'dataLayer' in window)).toBe(false);
});

test('the logo reacts to a click and to playback, and so does the tab icon', async ({ page }) => {
  await open(page, 'bst');
  const mark = page.locator('.brand-mark');
  const icon = page.locator('link[rel="icon"]');
  const original = await icon.getAttribute('href');
  expect(original).toBe('/dslab/favicon.svg');

  // A click spins the tree and the tab icon, then both settle again.
  await page.locator('.brand-button').click();
  await expect(mark).toHaveClass(/celebrate/);
  await expect(icon).toHaveAttribute('href', /^data:image\/svg\+xml,/);
  await expect(mark).not.toHaveClass(/celebrate/);
  await expect(icon).toHaveAttribute('href', original!);

  // While an operation plays, both show activity; afterwards they are idle again.
  await page.locator('#batch-values').fill('50, 30, 70, 20, 40');
  await page.getByRole('button', { name: 'Insert all', exact: true }).click();
  await expect(mark).toHaveClass(/busy/);
  await expect(icon).toHaveAttribute('href', /^data:image\/svg\+xml,/);
  await page.locator('.status-line button', { hasText: 'Jump to result' }).click();
  await expectReady(page);
  await expect(mark).not.toHaveClass(/busy/);
  await expect(icon).toHaveAttribute('href', original!);
});

test('the header links to the repository, on a phone too', { tag: '@smoke' }, async ({ page }) => {
  await open(page, 'avl');
  const link = page.getByRole('link', { name: 'Star on GitHub' });
  await expect(link).toHaveAttribute('href', 'https://github.com/its-harsh-here/dslab');
  await expect(link).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 320, height: 700 });
  await expect(link).toBeInViewport({ ratio: 1 });
  const darkMode = page.getByRole('button', { name: 'Dark mode' });
  await expect(darkMode).toBeInViewport({ ratio: 1 });
  // One line each, and the sidebar button keeps its size.
  expect((await link.boundingBox())!.height).toBeLessThan(40);
  expect((await darkMode.boundingBox())!.height).toBeLessThan(40);
  expect((await page.locator('.sidebar-toggle').boundingBox())!.width).toBe(36);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('the page names a share picture that the site serves at the stated size', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('./');
  const content = (property: string) => page.locator(`meta[property="${property}"]`).getAttribute('content');
  const address = (await content('og:image'))!;
  const site = 'https://its-harsh-here.github.io/dslab/';
  expect(address.startsWith(site)).toBe(true);
  // The same file from this build.
  const size = await page.evaluate(async (src) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    return [String(image.naturalWidth), String(image.naturalHeight)];
  }, address.slice(site.length));
  expect(size).toEqual([await content('og:image:width'), await content('og:image:height')]);
});

test('the DSLab title leads to the overview, which credits the developer', async ({ page }) => {
  await open(page, 'avl');
  await page.locator('.brand-link').click();
  await expect(page.locator('.home .hero')).toBeVisible();
  await expect(page).toHaveTitle('DSLab · Data structure visualizer');
  const credit = page.locator('.home-foot a', { hasText: 'its-harsh-here' });
  await expect(credit).toHaveAttribute('href', 'https://github.com/its-harsh-here');
  await expect(page.locator('.home-foot')).toContainText('Developed by its-harsh-here');
  await expect(page.locator('.home-foot')).not.toContainText('Source code');
  await page.goBack(); // the title link made a normal history entry
  await expect(page.locator('.workspace h2')).toHaveText('AVL tree');
});
