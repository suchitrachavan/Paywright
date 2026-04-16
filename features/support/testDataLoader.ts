import * as path from 'path';
import * as fs from 'fs';

export class TestDataLoader {
  private apiTestData: any;
  private uiTestData: any;
  private credentialsData: any;

  constructor() {
    const testDataDir = path.join(__dirname, '../../test-data');
    
    this.apiTestData = this.loadJson(path.join(testDataDir, 'api-test-data.json'));
    this.uiTestData = this.loadJson(path.join(testDataDir, 'ui-test-data.json'));
    this.credentialsData = this.loadJson(path.join(testDataDir, 'credentials.json'));
  }

  private loadJson(filePath: string): any {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      console.error(`Error loading test data from ${filePath}:`, error);
      return {};
    }
  }

  getApiTestData(category: string, testCase: string): any {
    return this.apiTestData?.[category]?.[testCase] || null;
  }

  getEndpoint(category: string, testCase: string): string {
    const testData = this.getApiTestData(category, testCase);
    return testData?.endpoint || '';
  }

  getPayload(category: string, testCase: string): any {
    const testData = this.getApiTestData(category, testCase);
    return testData?.payload || null;
  }

  getExpectedStatus(category: string, testCase: string): number {
    const testData = this.getApiTestData(category, testCase);
    return testData?.expectedStatus || 200;
  }

  getExpectedKeys(category: string, testCase: string): string[] {
    const testData = this.getApiTestData(category, testCase);
    return testData?.expectedKeys || [];
  }

  getUiTestData(section: string, key: string): any {
    return this.uiTestData?.[section]?.[key] || null;
  }

  getCredentials(userType: string): any {
    return this.credentialsData?.[userType] || null;
  }

  getAllTestCases(category: string): string[] {
    const categoryData = this.apiTestData?.[category] || {};
    return Object.keys(categoryData);
  }
}

export const testDataLoader = new TestDataLoader();
