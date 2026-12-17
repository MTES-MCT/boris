import { expect, test } from '@playwright/test';

const programmes = [
  {
    id: 'one',
    housingType: 'new',
    city: 'Paris',
    latitude: 48.86,
    longitude: 2.35,
  },
  {
    id: 'two',
    housingType: 'old',
    city: 'Bordeaux',
    latitude: 44.84,
    longitude: -0.58,
  },
].map((item) => ({
  ...item,
  departement: { code: '00' },
  source: 'https://example.org',
}));

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem('boris-cookies-consent', 'false'),
  );
  await page.route('**/api/brs-diffusion-websites/all', (route) =>
    route.fulfill({ json: { items: programmes, totalCount: 2 } }),
  );
  await page.route('https://tile.openstreetmap.org/**', (route) =>
    route.abort(),
  );
  await page.goto('http://localhost:4173/logements-brs-disponibles');
});

test('filters pins and cards and restores both types', async ({ page }) => {
  const pins = page.locator('#map .housing-pin');
  await expect(pins).toHaveCount(2);
  await page.getByRole('button', { name: 'Ancien', exact: true }).click();
  await expect(pins).toHaveCount(1);
  await expect(page.locator('#map .housing-pin.old')).toBeVisible();
  await expect(
    page.locator('article').filter({ hasText: 'Paris' }),
  ).toHaveCount(0);
  await page.getByRole('button', { name: 'Neuf', exact: true }).click();
  await expect(page.locator('#map .housing-pin.new')).toBeVisible();
  await page.getByRole('button', { name: 'Tous', exact: true }).click();
  await expect(pins).toHaveCount(2);
});

test('keeps the filter in list searches and resets it with Tous', async ({
  page,
}) => {
  await page.route('https://data.geopf.fr/geocodage/search**', (route) =>
    route.fulfill({
      json: {
        features: [
          {
            properties: { name: 'Paris', context: '75' },
            geometry: { coordinates: [2.35, 48.86] },
          },
        ],
      },
    }),
  );
  await page.route('**/api/brs-diffusion-websites?**', (route) =>
    route.fulfill({ json: { items: [], totalCount: 0 } }),
  );
  await page.getByRole('button', { name: 'Neuf', exact: true }).click();
  await page.getByRole('button', { name: 'Liste', exact: true }).click();
  await page.getByPlaceholder('Bordeaux, Marseille, Paris').fill('Paris');
  for (const [label, expected] of [
    ['Paris, 75', 'new'],
    ['Ancien', 'old'],
    ['Tous', null],
  ] as const) {
    const pending = page.waitForRequest('**/api/brs-diffusion-websites?**', {
      timeout: 5000,
    });
    await page
      .getByText(label, { exact: true })
      .first()
      .click({ timeout: 5000 });
    const params = new URL((await pending).url()).searchParams;
    expect(params.get('housingType')).toBe(expected);
    expect(params.get('page')).toBe('1');
  }
});

test('hides a selected mobile card when excluded', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#map .housing-pin.new').click();
  await expect(page.locator('#map article')).toBeVisible();
  await page.getByRole('button', { name: 'Ancien', exact: true }).click();
  await expect(page.locator('#map article')).toHaveCount(0);
});
