import { expect, test } from "@playwright/test";

test("creates a browser context and page", async ({ browser }) => {
  const context = await browser.newContext();

  try {
    const page = await context.newPage();
    await expect(page).toHaveURL("about:blank");
  } finally {
    await context.close();
  }
});