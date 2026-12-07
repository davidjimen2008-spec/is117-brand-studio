import { test, expect } from "@playwright/test";

test("Store A validates size and quantity, saves demo order and restores history", async ({
  page,
}) => {
  await page.goto("/store-a.html");
  await expect(page.locator("#clear-bag")).toHaveClass(/button-secondary/);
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
  expect(entry).toContain("Reference ");
  expect(entry).toContain("Size M");
  expect(entry).toContain("Quantity 2");
  expect(entry).toContain("Total $56.00 USD");
  await page.reload();
  await expect(page.locator("#order-history-list li").first()).toHaveText(
    entry,
  );
  await expect(page.locator("#order-history-list li").first()).toContainText(
    "$56.00",
  );
});

test("Store B offers the same purchase and keeps history after reload", async ({
  page,
}) => {
  await page.goto("/store-b.html");
  await expect(page.locator("#clear-bag")).toHaveClass(/button-secondary/);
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

test("peer-requested gallery controls work in both versions", async ({
  page,
}) => {
  for (const version of ["a", "b"]) {
    await page.goto("/store-" + version + ".html");
    const frame = page.locator(".product-image-frame");
    await expect(page.locator("#gallery-model")).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await expect(page.locator("#gallery-shirt")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(frame).toHaveClass(/shirt-only/);
    await expect(frame.locator(".wearer-image")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    const shirt = page.locator(".shirt-art");
    await expect(shirt).toBeVisible();
    await expect(shirt).toHaveAttribute("src", "assets/white-shirt-cutout.png");
    expect(
      await shirt.evaluate((image) => image.naturalWidth > 0),
    ).toBeTruthy();
    await page.locator("#gallery-model").click();
    await expect(frame).not.toHaveClass(/shirt-only/);
    await expect(frame.locator(".wearer-image")).toHaveAttribute(
      "aria-hidden",
      "false",
    );
    await expect(page.locator("#gallery-model")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.locator("#gallery-shirt").click();
    await expect(frame).toHaveClass(/shirt-only/);
    await page.getByRole("button", { name: "Zoom in" }).click();
    await expect(page.locator("#gallery-level")).toHaveText("125%");
    await expect(page.locator(".shirt-art")).toHaveCSS(
      "transform",
      "matrix(1.25, 0, 0, 1.25, 0, 0)",
    );
    await page.reload();
    await expect(page.locator("#gallery-level")).toHaveText("100%");
    await page.locator("#gallery-model").click();
    await expect(frame).not.toHaveClass(/ab-shirt-only/);
    await expect(frame.locator(".wearer-image")).toHaveAttribute(
      "aria-hidden",
      "false",
    );
  }
});

test("the homepage leads with a detailed solo tee and animates its entrance", async ({
  page,
}) => {
  await page.goto("/");
  const frame = page.locator(".product-image-frame");
  const shirt = page.locator(".shirt-art");
  await expect(frame).toHaveClass(/shirt-only/);
  await expect(shirt).toHaveAttribute(
    "alt",
    /Photo of a plain white short-sleeved crewneck T-shirt/,
  );
  expect(await shirt.evaluate((image) => image.naturalWidth > 0)).toBeTruthy();
  await expect(shirt).toHaveCSS("animation-name", "atm-shirt-enter");
  await expect(page.locator(".shirt-float")).toHaveCSS(
    "animation-name",
    "atm-shirt-float",
  );
  await expect(page.locator(".image-caption")).toContainText(
    "Photo reference only",
  );
  await expect(page.locator(".tee-art img")).toHaveAttribute(
    "src",
    "./assets/stock-tee-worn-pexels-17858295.jpg",
  );
  await expect(
    page.getByRole("link", { name: "Open full-size styling photo ↗" }),
  ).toHaveAttribute("href", "assets/stock-tee-worn-pexels-17858295.jpg");
  await expect(page.locator(".shirt-art")).toHaveAttribute(
    "src",
    "assets/white-shirt-cutout.png",
  );
  const photoLayout = await page.locator(".tee-art").evaluate((frame) => ({
    frameWidth: frame.getBoundingClientRect().width,
    imageWidth: frame.querySelector("img").getBoundingClientRect().width,
    columnWidth: frame.parentElement.getBoundingClientRect().width / 2,
  }));
  expect(photoLayout.frameWidth).toBeLessThan(photoLayout.columnWidth * 0.75);
  expect(photoLayout.imageWidth).toBeCloseTo(photoLayout.frameWidth, 0);
});

test("scroll reveals and the progress bar work on each storefront", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [route, revealSelector] of [
    ["/", "#demo-bag .bag-details"],
    ["/store-a.html", "#order-history"],
    ["/store-b.html", "#order-history"],
  ]) {
    await page.goto(route);
    await expect(page.locator(".scroll-progress-fill")).toBeAttached();
    const reveal = page.locator(revealSelector);
    await reveal.scrollIntoViewIfNeeded();
    await expect(reveal).toHaveClass(/is-visible/);
    await expect
      .poll(() =>
        page
          .locator(".scroll-progress-fill")
          .evaluate((element) => element.style.transform),
      )
      .not.toBe("scaleX(0)");
  }
});
