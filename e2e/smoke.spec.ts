import { expect, test, type Page } from "@playwright/test";

// One serial journey covering the Sprint 1 exit criteria against the real backend.
// Each run creates a fresh user in the dev Supabase project.
const user = {
  fullName: "Smoke Test Student",
  email: `e2e+${Date.now()}@mockmate.test`,
  password: "smoke-test-password-1",
};

async function openMenu(page: Page) {
  await page.getByRole("button", { name: "Open menu" }).click();
}

test("sign up, browse subjects, sign out, and log back in to the requested page", async ({ page }) => {
  await test.step("sign up lands on /subjects", async () => {
    await page.goto("/signup");
    await page.getByLabel("Full name").fill(user.fullName);
    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password").fill(user.password);
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page).toHaveURL(/\/subjects$/);
    await expect(page.getByRole("heading", { level: 1, name: "Subjects" })).toBeVisible();
  });

  await test.step("open Maths and expand a topic", async () => {
    await page.getByRole("link", { name: /Mathematics/ }).click();

    await expect(page).toHaveURL(/\/subjects\/4024$/);
    await expect(page.getByRole("heading", { level: 1, name: "Mathematics" })).toBeVisible();

    const firstTopic = page.locator("details").first();
    await firstTopic.locator("summary").click();
    await expect(firstTopic.getByRole("listitem").first()).toBeVisible();
  });

  await test.step("the menu shows the signed-in user and signs out", async () => {
    await openMenu(page);
    await expect(page.getByText(user.email)).toBeVisible();
    await page.getByRole("button", { name: "Sign out" }).click();

    await expect(page).toHaveURL(/\/login$/);
  });

  await test.step("a logged-out visit to /subjects goes to login and returns after it", async () => {
    await page.goto("/subjects");
    await expect(page).toHaveURL(/\/login\?next=%2Fsubjects$/);

    await page.getByLabel("Email").fill(user.email);
    await page.getByLabel("Password").fill(user.password);
    await page.getByRole("button", { name: "Log in" }).click();

    await expect(page).toHaveURL(/\/subjects$/);
  });

  await test.step("a student cannot open staff pages", async () => {
    await page.goto("/review");
    await expect(page).toHaveURL(/\/subjects$/);
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/subjects$/);
  });
});
