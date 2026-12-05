import { test, expect } from "../fixtures/base-test";

test.describe("Community Page Smoke Tests", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("/community/");
    });

    test("community page loads and displays contributors", async ({ page }) => {
        await expect(page).toHaveTitle(/Community/i);
        await expect(page.getByRole("heading", { name: "Community", level: 1 })).toBeVisible();

        // Established contributors appear
        await expect(page.getByRole("heading", { name: "Jeel Dobariya" })).toBeVisible();
        await expect(page.getByRole("heading", { name: "Harsha Vardhan Burra" })).toBeVisible();
    });

    test("A Guy community manager card renders with appropriate GitHub link", async ({ page }) => {
        // Find "A Guy" contributor card
        const guyCard = page.locator(".card").filter({ hasText: "A Guy" });
        await expect(guyCard).toBeVisible();
        await expect(guyCard).toHaveCount(1);

        // Role should be Community Manager
        await expect(guyCard.locator(".role")).toHaveText("Community Manager");

        // Verify GitHub link points to exact profile
        const githubLink = guyCard.locator("a[href='https://github.com/I-A-GUY']");
        await expect(githubLink).toBeVisible();
    });

    test("established contributors have appropriate social/GitHub links", async ({ page }) => {
        const harshaCard = page.locator(".card").filter({ hasText: "Harsha Vardhan Burra" });
        await expect(harshaCard).toBeVisible();

        // Verify GitHub link
        const githubLink = harshaCard.locator("a[href*='github.com/harsha-vardhan-burra']");
        await expect(githubLink).toBeVisible();
    });

    test("Achmad Daniel Syahputra card displays UI/UX Designer role and preserved links", async ({ page }) => {
        const achmadCard = page.locator(".card").filter({ hasText: "Achmad Daniel Syahputra" });
        await expect(achmadCard).toBeVisible();
        await expect(achmadCard).toHaveCount(1);

        await expect(achmadCard.locator(".role")).toHaveText("UI/UX Designer");
        await expect(achmadCard.locator("a[href='https://github.com/kudanilll']")).toBeVisible();
        await expect(achmadCard.locator("a[href='https://www.linkedin.com/in/achmaddaniel/']")).toBeVisible();
    });
});
