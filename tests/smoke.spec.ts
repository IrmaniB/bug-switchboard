import { test, expect } from "@playwright/test";

// 💨 SMOKE TESTS: quick checks that the store opens and the basics work.
// If these fail, nothing else matters, so they run first.

test.describe("Smoke tests", () => {
  // Before EVERY test in this group, open the store
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("the store loads with the right title", async ({ page }) => {
    await expect(page).toHaveTitle("Plum & Co.");
    await expect(
      page.getByRole("heading", { name: "Plum & Co." }),
    ).toBeVisible();
  });

  test("shows all 8 products", async ({ page }) => {
    await expect(page.getByTestId("product-card")).toHaveCount(8);
    await expect(page.getByTestId("result-count")).toHaveText("8 items");
  });

  test("the cart starts empty", async ({ page }) => {
    await expect(page.getByTestId("cart-empty")).toBeVisible();
    await expect(page.getByTestId("cart-count")).toHaveText("🛒 0");
  });

  test("adding a product puts it in the cart", async ({ page }) => {
    // Find the card that has "Midnight Fig Candle" in it, then click ITS button
    const candle = page
      .getByTestId("product-card")
      .filter({ hasText: "Midnight Fig Candle" });
    await candle.getByTestId("add-to-cart").click();

    await expect(page.getByTestId("cart-item")).toHaveCount(1);
    await expect(page.getByTestId("cart-item-name")).toHaveText(
      "Midnight Fig Candle",
    );
    await expect(page.getByTestId("cart-count")).toHaveText("🛒 1");
  });
});
