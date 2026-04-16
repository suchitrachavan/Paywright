import { Given, Then, When, DataTable } from '@cucumber/cucumber';
import assert from 'node:assert';
import { CustomWorld } from '../support/world';

Given('I open the UI home page', async function (this: CustomWorld) {
  await this.page.goto(this.uiBaseUrl);
  this.initialUrl = this.page.url();
  await this.page.waitForTimeout(3000);
});

Then('the page title should contain {string}', async function (
  this: CustomWorld,
  expectedText: string
) {
  const title = await this.page.title();
    await this.page.waitForTimeout(3000);
  assert.ok(
    title.includes(expectedText),
    `Expected "${title}" to contain "${expectedText}"`
  
  );
});


Then('I click on the button {string}',async function(this: CustomWorld, buttonLabel: string) {
   const locator = this.page.getByRole('button', { name: buttonLabel })
    .or(this.page.getByRole('link', { name: buttonLabel }));

  await locator.click();
});

Then('I verify {string}', async function(this: CustomWorld, testText: string) {
  const locator = this.page.locator('//a[text()="Installation"]');
  await this.page.waitForTimeout(3000);
  await locator.scrollIntoViewIfNeeded();
  const isVisible = await locator.isVisible();
  assert.ok(isVisible, `Expected "${testText}" to be visible on the page`);
});

When('I verify the page contains the following elements', async function(this: CustomWorld, dataTable: DataTable) {
  const elements = dataTable.hashes();
  
  for (const element of elements) {
    const { elementName, type, expectedVisible } = element;
    let locator;
    
    if (type === 'link') {
      locator = this.page.locator(`a:has-text("${elementName}")`);
    } else if (type === 'button') {
      locator = this.page.locator(`button:has-text("${elementName}")`);
    } else {
      locator = this.page.locator(`//${type}[text()="${elementName}"]`);
    }
    
    try {
      await locator.scrollIntoViewIfNeeded({ timeout: 5000 });
      const isVisible = await locator.isVisible({ timeout: 5000 });
      
      if (expectedVisible === 'true') {
        assert.ok(isVisible, `Expected "${elementName}" to be visible on the page`);
      } else {
        assert.ok(!isVisible, `Expected "${elementName}" to not be visible on the page`);
      }
    } catch (error) {
      if (expectedVisible === 'true') {
        throw new Error(`Expected "${elementName}" to be visible on the page but element not found`);
      }
    }
  }
});

Then('the page should navigate {word}', async function(this: CustomWorld, expectedNavigation: string) {
  const currentUrl = this.page.url();
  const initialUrl = this.initialUrl;
  
  if (expectedNavigation === 'true') {
    assert.notStrictEqual(currentUrl, initialUrl, 'Expected page to navigate but URL remained the same');
  } else {
    assert.strictEqual(currentUrl, initialUrl, 'Expected page to remain on the same URL');
  }
});