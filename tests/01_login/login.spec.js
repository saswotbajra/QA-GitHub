const { test, expect } = require('@playwright/test');
const testData = require("../../Fixtures/login.fixture.json");
import { LoginPage } from '../../pageObjects/login.po.js';

test.beforeEach(async ({ page }) => {
    await page.goto("/", { waitUntil: 'domcontentloaded' });
    await page.setViewportSize({
      width: 1360,
      height: 760,
    });
  });

test.describe("Login test", () => {
    test.setTimeout(120000);
    test.describe("invalid login tests", () => {
        test.describe.configure({ mode: "serial" });
        test("login invalid", async ({ page }) => {
            const login = new LoginPage(page);
            await login.login(
                testData.invalidUser.username,
                testData.invalidUser.password
            );
            await login.verifyInvalidLogin();
            await page.waitForTimeout(2000); // Small delay for stability
        });
    });

    test.describe("valid login test", () => {
        test("valid login", async ({ page }) => {
            const login = new LoginPage(page);
            await login.login(
                testData.validUser.username,
                testData.validUser.password
            );
            await page.waitForTimeout(5000);
            await login.verifyValidLogin();
            await page.waitForTimeout(2000); // Small delay for stability
        });
    });
});