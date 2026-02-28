import { expect, test } from "@playwright/test";

test.describe("login page", () => {
	test("should load", async ({ page }) => {
		await page.goto("/login");

		await expect(
			page.getByRole("heading", {
				name: "Sign in to your account",
			}),
		).toBeVisible();
	});
});
