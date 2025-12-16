const { Before, After,AfterAll } = require("@cucumber/cucumber");
const { chromium } = require("playwright");

Before({timeout: 60000},async function () {
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function () {
  await this.page.close();
  await this.context.close();
  await this.browser.close();
});
AfterAll(async function () {
  await this.browser.close();
});
