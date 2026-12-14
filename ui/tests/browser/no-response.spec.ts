import { test, expect } from "@playwright/test";
for (const width of [1280, 390]) {
  test(`Tracker displays backend No Response without manual aging at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/tracker");
    const tabs = page.getByRole("radiogroup", { name: "Show" });
    await expect(tabs.getByRole("radio")).toHaveText([
      /^All/,
      /^Applied/,
      /^In progress/,
      /^To apply/,
    ]);
    await tabs.getByRole("radio", { name: /^To apply/ }).click();
    const more = page.getByRole("button", { name: "More statuses" });
    await more.click();
    const options = page.getByRole("menuitemradio");
    await expect(options).toHaveText([
      /^Rejected/,
      /^No response/i,
      /^Unsuccessful/,
    ]);
    await options.first().click();
    await expect(more).toContainText("Rejected");
    await expect(
      page.getByRole("button", { name: "Mark all no response…", exact: true }),
    ).toHaveCount(0);
    await page.goto("/tracker?status=no%20response");
    await expect(
      page.getByRole("heading", { name: "Tracker", exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}
