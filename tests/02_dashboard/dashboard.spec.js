const { test, expect } = require('@playwright/test');
const dashboardTestData = require("../../Fixtures/dashboard.fixture.json");
const loginTestData = require("../../Fixtures/login.fixture.json");
import { DashboardPage } from '../../pageObjects/dashboard.po.js';
import { LoginPage } from '../../pageObjects/login.po.js';

test.beforeEach(async ({ page }) => {
    await page.goto("/", { waitUntil: 'domcontentloaded' });
    await page.setViewportSize({
      width: 1360,
      height: 760,
    });
  });

test.describe("Dashboard test", () => {
    test.describe("Search test, Create new repository, Delete repository", () => {
      test("Search", async ({ page }) => {
        test.setTimeout(120000); // sets timeout to 60 seconds
        const login = new LoginPage(page);
        await login.login(
          loginTestData.validUser.username,
          loginTestData.validUser.password
        );
        await page.waitForTimeout(10000);

        const dashboard = new DashboardPage(page);
        await dashboard.search(dashboardTestData.searchTerm);
        await page.waitForTimeout(2000); // Small delay for stability

        await dashboard.createNewRepository(dashboardTestData.repoTitle, dashboardTestData.repoDescription);
        await page.waitForTimeout(2000); // Small delay for stability
        await dashboard.verifyRepositoryCreated(dashboardTestData.repoTitle);
        await page.waitForTimeout(2000); // Small delay for stability
        await dashboard.deleteRepository();
        await page.waitForTimeout(2000); // Small delay for stability
        });
    });
});