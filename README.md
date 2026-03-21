# Playwright QA Automation Project

## 📌 Project Description
This project is an end-to-end test automation framework built using Playwright and JavaScript.
The tests are implemented on the SauceDemo website, which a sample e-commerce application designed specifically for practicing test automation.
It covers positive and negative login scenarios along with an end-to-end login and logout user flow.

## 🧪 Test Scenarios
- Valid login
- Invalid login
- Empty login
- Login and logout flow

## 🛠️ Tech Stack
- Playwright
- JavaScript (Node.js)

## ▶️ How to Run Tests
```bash
npx playwright test

## Test Report
![Playwright Test Report](test-results/playwright-test-report.png)
All end-to-end tests passed successfully ✅

Project Structure
tests/ → test files
pages/ → Page Object Model
fixtures/ → test data