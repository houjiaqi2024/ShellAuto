import { defineConfig } from './node_modules/@trident/e2e-common/src/config.js';
import path from 'path';
import fs from 'fs';
import { devices } from '@playwright/test';
import { CustomCredentialProvider, UserCredential } from '@trident/e2e-common';

/**
 * 定义 Daily 环境的 KeyVault 凭据
 */


const legacyTridentTestCredential: CustomCredentialProvider = {
  type: 'custom',

  // 获取用户凭据
  getUserCredentials: async () => {
      const credentials: UserCredential[] = [
          {
              username: 'AdminUser01@dxtprimary07112025.onmicrosoft.com',
              certificate: {
                  pfx: fs.readFileSync('D:/E2E_Test/ShellAuto/certificate/bami-tenant-adminuser-adminuser01-dxtprimary07112025-20251011.pfx')
              }
          }
      ];

      return credentials;
  }
};



/**
 * Playwright config
 */
export default defineConfig({
    testDir: path.join(__dirname, './src/tests'), // 测试目录
    use: {
        environment: 'https://dxt.powerbi.com', 
        credential: [
          legacyTridentTestCredential,
        ],
        ...devices['Desktop Chrome'],
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
    },
    projects: [
        {
            name: 'daily-chromium',
            use: {
                ...devices['Desktop Chrome'],
            },
        },
    ],
});
