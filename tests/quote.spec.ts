import { test, expect, type Page } from '@playwright/test';

/**
 * The quote form. Nothing here really sends: Formspree and the phone ping are stood in for,
 * so the tests can read exactly what would have gone out.
 */
type Sent = { to: string; body: Record<string, string> };

async function standIn(page: Page, formspreeStatus = 200) {
  const sent: Sent[] = [];
  await page.route('https://formspree.io/**', (route) => {
    sent.push({ to: 'formspree', body: route.request().postDataJSON() });
    return route.fulfill({ status: formspreeStatus, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.route('**/api/notify', (route) => {
    sent.push({ to: 'notify', body: route.request().postDataJSON() });
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  return sent;
}

test('a link can pre-pick what the person needs', async ({ page }) => {
  await page.goto('/quote?need=app');
  await expect(page.locator('input[name="need"][value="An app for my business"]')).toBeChecked();
  await page.goto('/quote?need=website');
  await expect(page.locator('input[name="need"][value="A website"]')).toBeChecked();
});

test('an empty form asks for a name and a phone number, and sends nothing', async ({ page }) => {
  const sent = await standIn(page);
  await page.goto('/quote', { waitUntil: 'networkidle' });
  await page.click('#f-send');
  await expect(page.locator('#e-name')).toBeVisible();
  await expect(page.locator('#e-phone')).toBeVisible();
  await expect(page.locator('#f-name')).toBeFocused();
  expect(sent).toEqual([]);
});

test('"Email me" needs an email, and a bad email is caught', async ({ page }) => {
  const sent = await standIn(page);
  await page.goto('/quote', { waitUntil: 'networkidle' });
  await page.fill('#f-name', 'Test Person');
  await page.fill('#f-phone', '705 555 0100');
  await page.check('input[name="contact_pref"][value="Email"]');
  await page.click('#f-send');
  await expect(page.locator('#e-email')).toHaveText('Please add your email so I can reply there.');
  await page.fill('#f-email', 'not-an-email');
  await page.click('#f-send');
  await expect(page.locator('#e-email')).toBeVisible();
  expect(sent).toEqual([]);
});

test('a good form goes to the studio, pings the phone, and says so', async ({ page }) => {
  const sent = await standIn(page);
  await page.goto('/quote?need=website&trade=plumbers', { waitUntil: 'networkidle' });
  await page.fill('#f-name', 'Test Person');
  await page.fill('#f-phone', '705 555 0100');
  await page.fill('#f-notes', 'Test note');
  await page.click('#f-send');

  await expect(page.locator('#sent')).toBeVisible();
  await expect(page.locator('#quote-form')).toBeHidden();
  await expect(page.locator('#sent-h')).toBeFocused();

  const mail = sent.find((s) => s.to === 'formspree')!.body;
  expect(mail).toMatchObject({ name: 'Test Person', phone: '705 555 0100', need: 'A website', contact_pref: 'Call', trade: 'plumbers', notes: 'Test note' });
  expect(mail._subject).toContain('bertrandstudio.ca');

  await expect.poll(() => sent.find((s) => s.to === 'notify')?.body).toMatchObject({ type: 'intake', source: 'studio-quote', name: 'Test Person', service: 'A website' });
});

test('if sending fails, the form says so and gives the phone number', async ({ page }) => {
  await standIn(page, 500);
  await page.goto('/quote', { waitUntil: 'networkidle' });
  await page.fill('#f-name', 'Test Person');
  await page.fill('#f-phone', '7055550100');
  await page.click('#f-send');
  await expect(page.locator('#form-err')).toContainText('(705) 413-3705');
  await expect(page.locator('#f-send')).toBeEnabled();
  await expect(page.locator('#quote-form')).toBeVisible();
});
