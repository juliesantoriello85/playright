const { test, expect } = require('@playwright/test');

const loginUrl = '/login/index#signin';

async function dismissCookieBanner(page) {
  const acceptButton = page.getByRole('button', { name: 'Accepter' });

  if (await acceptButton.isVisible().catch(() => false)) {
    await acceptButton.click();
  }
}

async function findEmailField(page) {
  return page
    .locator('input[type="email"], input[name*="email" i], input[id*="email" i], input[name*="login" i], input[id*="login" i]')
    .first();
}

async function findPasswordField(page) {
  return page.locator('input[type="password"]').first();
}

function findSignInSubmitButton(page) {
  return page.locator('form').getByRole('button', { name: 'Se connecter' });
}

test.describe('Voyage Prive login page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
    await dismissCookieBanner(page);
  });

  test('loads the sign-in form', async ({ page }) => {
    await expect(page).toHaveURL(/\/login\/index#signin/);
    await expect(await findEmailField(page)).toBeVisible();
    await expect(await findPasswordField(page)).toBeVisible();
  });

  test('shows validation when the sign-in form is submitted empty', async ({ page }) => {
    const emailField = await findEmailField(page);
    const passwordField = await findPasswordField(page);

    await expect(emailField).toBeVisible();
    await expect(passwordField).toBeVisible();

    await passwordField.press('Enter');

    await expect(emailField).toHaveClass(/error/);
  });

  test('can submit credentials from environment variables', async ({ page }) => {
    const email = process.env.VOYAGE_PRIVE_EMAIL;
    const password = process.env.VOYAGE_PRIVE_PASSWORD;

    test.skip(!email || !password, 'Set VOYAGE_PRIVE_EMAIL and VOYAGE_PRIVE_PASSWORD to run this test.');

    await (await findEmailField(page)).fill(email);
    await (await findPasswordField(page)).fill(password);

    const signInButton = findSignInSubmitButton(page);

    await expect(signInButton).toBeVisible();
    await signInButton.click();

    await expect(page).not.toHaveURL(/\/login\/index#signin/);
  });
});
