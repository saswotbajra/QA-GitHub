const { expect } = require('@playwright/test');
const { log } = require('console');

exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page;

        this.usernameInput = page.locator('//input[@name="login"]');
        this.passwordInput = page.locator('//input[@id="password"]');
        this.signInButton = page.locator('input[name="commit"]');

        this.errorMessage = page.locator('//div[@role="alert"]');
        this.dashboard = page.locator('//div[@id="dashboard"]');
    }

    async goto() {
        await this.page.goto('/login');
    }

    async login(username, password) {
        await this.goto();
        await this.page.waitForTimeout(1000);

        await this.usernameInput.fill(username);
        await this.page.waitForTimeout(1000);

        await this.passwordInput.fill(password);
        await this.page.waitForTimeout(1000);
        
        await this.signInButton.click();
        await this.page.waitForTimeout(2000);
    }
    
    async verifyInvalidLogin() {
        await expect(this.errorMessage).toHaveText('Incorrect username or password.');
        await this.page.waitForTimeout(2000);
    }

    async verifyValidLogin() {
        await expect(this.dashboard).toBeVisible();
    }
    
}