const { expect } = require('@playwright/test');
const { log } = require('console');

exports.DashboardPage = class DashboardPage {
    constructor(page) {
        this.page = page;
        this.dashboard = '//div[@id="dashboard"]';
        this.searchInput = page.locator('//input[@id="query-builder-test"]');

        this.settingsButton = page.locator('#settings-tab');
        // this.deleteRepositoryButton = page.locator('//button[@type="submit"]');
        this.deleteRepositoryButton = page.getByRole('button', { name: 'Delete this repository' });
        this.deleteRepositoryInput = page.locator('#verification_field');
        this.deleteRepositoryConfirmButton = page.locator('#repo-delete-proceed-button');
    }

    async goto() {
        await this.page.goto('/');
    }

    async search(query) {
        await this.page.keyboard.press('/');
        await this.page.waitForTimeout(2000);
        // await this.searchButton.click();
        await this.searchInput.fill(query);
        await this.page.waitForTimeout(1000);
        await this.searchInput.press('Enter');
        await this.page.waitForTimeout(5000);
    }

    async verifySearchResults(query) {
        await expect(this.page.locator('//div[@data-testid="results-list"]//div//span').first()).toHaveText(query);
    }

    async createNewRepository(repoName, repoDescription) {
        await this.gotoDashboard();
        await this.page.waitForTimeout(2000);
        
        await this.page.locator('//a[@href="/new"]').first().click();
        await this.page.waitForTimeout(2000);
        
        await this.page.locator('//input[@aria-describedby="RepoNameInput-is-available RepoNameInput-message"]').fill(repoName);
        await this.page.waitForTimeout(2000);
        
        await this.page.getByLabel('Description').fill(repoDescription);
        await this.page.waitForTimeout(2000);

        await this.page.getByLabel('Private').check();
        await this.page.waitForTimeout(2000);
        
        await this.page.getByRole('button', { name: 'Create repository' }).click();
        await this.page.waitForTimeout(2000);
        // await this.page.locator('//button[@type="submit"]').click();
        // await this.page.waitForTimeout(2000);
    }

    async verifyRepositoryCreated(repoName) {
      // await expect(this.page.locator('//div[@data-testid="results-list"]//div//span').first()).toHaveText(query);
      const repoLink = await this.page.locator('strong[itemprop="name"] a');
      await expect(repoLink).toHaveText(repoName);
    }

    async deleteRepository() {
      await this.settingsButton.click();
      await this.page.waitForTimeout(2000);
      await this.deleteRepositoryButton.click();
      await this.page.waitForTimeout(2000);

      await this.page.getByRole('button', { name: 'I want to delete this repository' }).click();
      await this.page.waitForTimeout(2000);
      
      await this.page.getByRole('button', { name: 'I have read and understand these effects' }).click();
      await this.page.waitForTimeout(2000);

      const labelText = await this.page.locator('label[for="verification_field"]').innerText();
      const match = labelText.match(/"([^"]+)"/);
      const repoNameToType = match ? match[1] : null;

      await this.deleteRepositoryInput.fill(repoNameToType);
      await this.page.waitForTimeout(2000);
      await this.deleteRepositoryConfirmButton.click();
      await this.page.waitForTimeout(2000);
    }

    async gotoDashboard() {
      await this.page.goto('/dashboard');
    }

}