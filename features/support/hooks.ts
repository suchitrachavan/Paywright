import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, request } from 'playwright';
import { CustomWorld } from './world';

setDefaultTimeout(60 * 1000);

Before(async function (this: CustomWorld) {
  this.uiBaseUrl = process.env.UI_BASE_URL || 'https://playwright.dev';

  this.browser = await chromium.launch({
    headless: process.env.HEADLESS === 'true'
  });

  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();

  this.api = await request.newContext({
    baseURL: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
    extraHTTPHeaders: {
       Accept: 'application/json',
      'Content-Type': 'application/json'
    }
  });
});

After(async function (this: CustomWorld) {
  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
  await this.api?.dispose();
});