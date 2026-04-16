import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'node:assert';
import { CustomWorld } from '../support/world';
import { testDataLoader } from '../support/testDataLoader';

Given('I send a GET request to {string}', async function (
  this: CustomWorld,
  endpoint: string
) {
  this.response = await this.api.get(endpoint);

  const contentType = this.response.headers()['content-type'] || '';

  if (contentType.includes('application/json')) {
    this.responseBody = await this.response.json();
  } else {
    this.responseBody = await this.response.text();
  }
});

When('I send a POST request to {string} with body', async function (
  this: CustomWorld,
  endpoint: string,
  docString: string
) {
  const payload = JSON.parse(docString);

  this.response = await this.api.post(endpoint, {
    data: payload
  });

  const contentType = this.response.headers()['content-type'] || '';

  if (contentType.includes('application/json')) {
    this.responseBody = await this.response.json();
  } else {
    this.responseBody = await this.response.text();
  }
});

Then('the API response status should be {int}', function (
  this: CustomWorld,
  expectedStatus: number
) {
  assert.ok(this.response, 'Response was not received');
  assert.strictEqual(this.response.status(), expectedStatus);
});

Then('the API response should contain key {string}', function (
  this: CustomWorld,
  key: string
) {
  assert.ok(this.responseBody, 'Response body is empty');
  assert.ok(
    key in this.responseBody,
    `Expected key "${key}" to exist in response body`
  );
});

Given('I send a GET request using test data {string} from {string}', async function (
  this: CustomWorld,
  testCase: string,
  category: string
) {
  const endpoint = testDataLoader.getEndpoint(category, testCase);
  assert.ok(endpoint, `Test data not found for ${category}.${testCase}`);

  this.response = await this.api.get(endpoint);

  const contentType = this.response.headers()['content-type'] || '';

  if (contentType.includes('application/json')) {
    this.responseBody = await this.response.json();
  } else {
    this.responseBody = await this.response.text();
  }
});

When('I send a POST request using test data {string} from {string}', async function (
  this: CustomWorld,
  testCase: string,
  category: string
) {
  const endpoint = testDataLoader.getEndpoint(category, testCase);
  const payload = testDataLoader.getPayload(category, testCase);
  
  assert.ok(endpoint, `Test data not found for ${category}.${testCase}`);
  assert.ok(payload, `Payload not found for ${category}.${testCase}`);

  this.response = await this.api.post(endpoint, {
    data: payload
  });

  const contentType = this.response.headers()['content-type'] || '';

  if (contentType.includes('application/json')) {
    this.responseBody = await this.response.json();
  } else {
    this.responseBody = await this.response.text();
  }
});

Then('the API response status should match test data {string} from {string}', function (
  this: CustomWorld,
  testCase: string,
  category: string
) {
  const expectedStatus = testDataLoader.getExpectedStatus(category, testCase);
  assert.ok(this.response, 'Response was not received');
  assert.strictEqual(this.response.status(), expectedStatus);
});

Then('the API response should contain all expected keys from test data {string} in {string}', function (
  this: CustomWorld,
  testCase: string,
  category: string
) {
  const expectedKeys = testDataLoader.getExpectedKeys(category, testCase);
  assert.ok(this.responseBody, 'Response body is empty');
  
  for (const key of expectedKeys) {
    assert.ok(
      key in this.responseBody,
      `Expected key "${key}" to exist in response body`
    );
  }
});