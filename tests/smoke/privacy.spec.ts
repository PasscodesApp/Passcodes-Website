import { test, expect } from "../fixtures/base-test";

test.describe("Privacy Policy Page Smoke Tests", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("/privacy/");
    });

    test("loads directly with draft status, effective-date qualification, and source provenance", async ({
        page,
    }) => {
        await expect(page).toHaveTitle(/Privacy Policy \(Draft\)/i);
        await expect(
            page.getByRole("heading", { name: "Privacy Policy", level: 1 })
        ).toBeVisible();

        await expect(page.getByText("Draft Policy — Not Finalized")).toBeVisible();
        await expect(
            page.getByText(/Not yet effective \(tentative: 2027-01-01\)/i)
        ).toBeVisible();

        const canonicalLink = page.getByRole("link", {
            name: /Canonical PRIVACY\.md on GitHub/i,
        });
        await expect(canonicalLink).toBeVisible();
        await expect(canonicalLink).toHaveAttribute(
            "href",
            "https://github.com/PasscodesApp/Passcodes/blob/main/PRIVACY.md"
        );

        const snapshotLink = page.getByRole("link", {
            name: /Snapshot 55f873f/i,
        });
        await expect(snapshotLink).toBeVisible();
        await expect(snapshotLink).toHaveAttribute(
            "href",
            "https://github.com/PasscodesApp/Passcodes/blob/55f873fdc924ab791521e7625afcd56b9d381050/PRIVACY.md"
        );
    });

    test("distinguishes Android app vs website and clarifies release vs main encryption scope", async ({
        page,
    }) => {
        await expect(
            page.getByRole("heading", { name: /Scope: Android App vs\. Website/i })
        ).toBeVisible();
        await expect(
            page.getByRole("heading", {
                name: /Release & Encryption Status Context/i,
            })
        ).toBeVisible();
        await expect(page.getByText(/Argon2id/i).first()).toBeVisible();
        await expect(page.getByText(/XChaCha20-Poly1305/i).first()).toBeVisible();
    });

    test("preserves verbatim upstream policy sections, warnings, and resolved links", async ({
        page,
    }) => {
        const policyArticle = page.getByRole("article", {
            name: /Upstream Passcodes Privacy Policy \(Draft\)/i,
        });
        await expect(policyArticle).toBeVisible();

        // Draft and encryption warnings preserved verbatim
        await expect(
            policyArticle.locator("blockquote").filter({
                hasText: /This privacy policy is a draft/i,
            })
        ).toBeVisible();
        await expect(
            policyArticle.locator("blockquote").filter({
                hasText: /Your data is\s+not\s+encrypted yet/i,
            })
        ).toBeVisible();

        // All 11 upstream sections present
        const expectedHeadings = [
            "Our approach",
            "Information Passcodes handles",
            "How your information is used",
            "When information leaves your device",
            "Third-party services",
            "Security",
            "Data retention and deletion",
            "Your choices",
            "Children",
            "Changes to this policy",
            "Contact",
        ];
        for (const heading of expectedHeadings) {
            await expect(
                policyArticle.getByRole("heading", { name: heading, level: 2 })
            ).toBeVisible();
        }

        // Material qualifications retained
        await expect(
            policyArticle.locator("li").filter({
                hasText: /Google CSV and Passcodes JSON files are\s+not\s+encrypted/i,
            })
        ).toBeVisible();
        await expect(
            policyArticle.locator("li").filter({
                hasText: /encrypted Passcodes\s+backup\s+\(\.passcodes\)/i,
            })
        ).toBeVisible();
        await expect(
            policyArticle.getByText(/jeeldobariya38@gmail\.com/i).first()
        ).toBeVisible();

        // Relative ./SECURITY.md resolved to canonical GitHub SECURITY.md
        const securityLinks = policyArticle.locator(
            "a[href='https://github.com/PasscodesApp/Passcodes/blob/main/SECURITY.md']"
        );
        await expect(securityLinks).toHaveCount(2);
    });

    test("in-page section navigation links target matching headings and theme toggle works", async ({
        page,
    }) => {
        const sectionNav = page
            .getByRole("navigation", { name: /Privacy policy (contents|sections)/i })
            .and(page.locator(":visible"))
            .first();
        await expect(sectionNav).toBeVisible();

        const securityJump = sectionNav.getByRole("link", { name: /Security/i });
        await expect(securityJump).toHaveAttribute("href", "#security");
        await securityJump.click();
        await expect(page).toHaveURL(/#security$/);

        const themeBtn = page
            .getByRole("button", { name: /Switch to (light|dark) mode/i })
            .and(page.locator(":visible"));
        await themeBtn.click();
        await expect(page.locator("html")).toHaveClass(/light/);
    });
});
