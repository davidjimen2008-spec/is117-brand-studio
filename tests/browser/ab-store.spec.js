import { test, expect } from "@playwright/test";

test("Store A validates size and quantity, saves demo order and restores history", async ({
  page,
}) => {
  await page.goto("/store-a.html");
  await page.getByRole("button", { name: /Add to demo bag/ }).click();
  await expect(page.locator("#size-error")).toBeVisible();
  await expect(page.locator("#bag-count")).toHaveText("0");

  await page.locator('input[name="size"][value="M"]').check();
  await page.locator("#quantity").fill("0");
  await page.getByRole("button", { name: /Add to demo bag/ }).click();
  await expect(page.locator("#quantity-error")).toBeVisible();
  await expect(page.locator("#bag-count")).toHaveText("0");

  await page.locator("#quantity").fill("2");
  await expect(page.locator("#live-total")).toHaveText("$56.00");
  await page.getByRole("button", { name: /Add to demo bag/ }).click();
  await expect(page.locator("#bag-count")).toHaveText("2");
  await expect(page.locator("#bag-total")).toHaveText("$56.00");
  await page.getByRole("button", { name: /Place demo order/ }).click();
  await expect(page.locator("#checkout-message")).toContainText(
    "Demo order confirmed",
  );
  const entry = await page
    .locator("#order-history-list li")
    .first()
    .textContent();
  expect(entry).toContain("Size M");
  expect(entry).toContain("Quantity 2");
  expect(entry).toContain("$56.00");
  await page.reload();
  await expect(page.locator("#order-history-list li").first()).toHaveText(
    entry,
  );
});

test("Store B offers the same purchase and keeps history after reload", async ({
  page,
}) => {
  await page.goto("/store-b.html");
  await expect(page.locator("#editorial-title")).toBeVisible();
  await page.locator('input[name="size"][value="M"]').check();
  await page.locator("#quantity").fill("2");
  await page.getByRole("button", { name: /Add to demo bag/ }).click();
  await expect(page.locator("#bag-total")).toHaveText("$56.00");
  await page.getByRole("button", { name: /Place demo order/ }).click();
  await expect(page.locator("#checkout-message")).toContainText("$56.00");
  const entry = await page
    .locator("#order-history-list li")
    .first()
    .textContent();
  await page.reload();
  await expect(page.locator("#order-history-list li").first()).toHaveText(
    entry,
  );
});

test("orders from Store A appear in Store B history within one browser", async ({
  page,
}) => {
  await page.goto("/store-a.html");
  await page.locator('input[name="size"][value="L"]').check();
  await page.locator("#quantity").fill("3");
  await page.getByRole("button", { name: /Add to demo bag/ }).click();
  await page.getByRole("button", { name: /Place demo order/ }).click();
  const entry = await page
    .locator("#order-history-list li")
    .first()
    .textContent();
  await page.goto("/store-b.html");
  await expect(page.locator("#order-history-list li").first()).toHaveText(
    entry,
  );
});
