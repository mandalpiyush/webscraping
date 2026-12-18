require("dotenv").config();

const { chromium } = require("playwright");

async function main() {
  const browser = await chromium.launch({
    headless: false,
    channel: "chrome",
  });

  const page = await browser.newPage();

  // Open Codewars login page
  await page.goto("https://www.codewars.com/users/sign_in");

  // Find the email and password fields
  const emailInput = page.locator("#user_email");
  const passwordInput = page.locator("#user_password");

  // Enter credentials from .env
  await emailInput.fill(process.env.CODEWARS_EMAIL);
  await passwordInput.fill(process.env.CODEWARS_PASSWORD);

  // Click Sign in
  await page.locator('button[type="submit"]').click();

  // Wait for the page to respond
  await page.waitForTimeout(3000);

  console.log("Current URL:", page.url());

  await page.waitForTimeout(5000);

  //await browser.close();
}

main().catch(console.error);
