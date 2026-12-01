import { expect, test } from "@playwright/test";

test("contacts group locations while preserving separate simulations and recipients", async ({
  page,
}) => {
  await page.goto("/ofs/ofs-a/simulations");
  await expect(page.locator("tbody tr")).toHaveCount(2);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Simulations (2)",
  );
  await expect(page.getByRole("cell", { name: /Alice Martin/ })).toHaveCount(2);
  await expect(page.getByText(/1 nouveau\(x\) contact/)).toBeVisible();
  const first = page.locator("tbody tr").first();
  await expect(first.locator("summary")).toContainText("Rennes, Saint-Malo");
  await expect(first.locator("summary")).toContainText("3 autre(s)");
  await expect(first.getByText("Code INSEE : 35236")).not.toBeVisible();
  await first.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(first.locator(".contact-locations__list > li")).toHaveCount(5);
  await expect(
    first.locator(".contact-locations__list > li").last(),
  ).toContainText("35236");
  await expect(
    first.locator(".contact-locations__list > li").first(),
  ).toContainText("Habitat Rennes");
  await expect(
    first.locator(".contact-locations__list > li").nth(1),
  ).toContainText("Habitat Côte");
  await first.getByLabel("Action", { exact: true }).selectOption("RECONTACTED");
  await expect(first.getByLabel("Action", { exact: true })).toBeEnabled();
  await expect(first.getByLabel("Action", { exact: true })).toHaveValue(
    "RECONTACTED",
  );
  await page.screenshot({
    path: test.info().outputPath("grouped-contacts.png"),
    fullPage: true,
  });
});

test("location details open on touch-sized screens, including missing cities", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ofs/ofs-a/simulations");
  const last = page.locator("tbody tr").last();
  await last.locator("summary").click();
  await expect(last.locator(".contact-locations__list")).toContainText(
    "Département 35",
  );
  await expect(last.locator(".contact-locations__list")).toContainText(
    "Aucun commercialisateur",
  );
});

for (const width of [1440, 1280, 1024, 768, 390]) {
  test(`dashboard fits at ${width}px without hiding contact information`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/ofs/ofs-a/simulations");
    const filters = page.locator("#contact-filters");
    const alert = page.locator(".fr-alert--info");
    const alertBox = (await alert.boundingBox())!;
    const filtersBox = (await filters.boundingBox())!;
    expect(alertBox.y + alertBox.height).toBeLessThanOrEqual(filtersBox.y);
    if (width >= 1024) {
      const button = (await filters
        .getByRole("button", { name: "Filtrer", exact: true })
        .boundingBox())!;
      for (const id of ["#contact-filter", "#location-filter"]) {
        const input = (await page.locator(id).boundingBox())!;
        expect(Math.abs(button.y - input.y)).toBeLessThanOrEqual(1);
        expect(Math.abs(button.height - input.height)).toBeLessThanOrEqual(1);
      }
    }
    const table = page.locator("table");
    const first = page.locator("tbody tr").first();
    await expect(
      first.getByRole("link", { name: "alice@example.test" }),
    ).toBeVisible();
    await expect(first.getByLabel("Statut", { exact: true })).toBeVisible();
    await expect(first.locator(".household-size")).toHaveText("2 personnes");
    await expect(first.locator("summary")).not.toContainText(
      "Voir les détails",
    );
    await first.locator("summary").click();
    await expect(first.locator(".contact-locations__list")).toBeVisible();
    const dimensions = await table.evaluate((element) => ({
      width: element.clientWidth,
      contentWidth: element.scrollWidth,
      right: element.getBoundingClientRect().right,
      viewport: window.innerWidth,
      pageWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.contentWidth).toBeLessThanOrEqual(dimensions.width + 1);
    expect(dimensions.right).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.pageWidth).toBeLessThanOrEqual(dimensions.viewport);
    await first.locator("summary").click();
    await page.screenshot({
      path: test.info().outputPath(`dashboard-${width}.png`),
      fullPage: true,
    });
  });
}
