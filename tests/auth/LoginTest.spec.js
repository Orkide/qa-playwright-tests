const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
import { users } from '../../fixtures/testData';



test('positive login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(users.validUser.email , users.validUser.password);

  await expect(page).toHaveURL(/inventory/);
});

test('invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(users.invalidUser.email, users.invalidUser.password);

  await expect(loginPage.getErrorMessage()).toBeVisible();
});


test('empty login should show error', async ({ page }) => {
  
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(users.emptyUser.email, users.emptyUser.password);
  await expect(loginPage.getErrorMessage()).toBeVisible();
});

test('user can login and logout', async ({ page }) => {

  const loginPage = new LoginPage(page);
  
  await loginPage.goto();

  await loginPage.login(users.validUser.email, users.validUser.password);
  
  await expect(page).toHaveURL(/inventory/);

  await loginPage.logout();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
});