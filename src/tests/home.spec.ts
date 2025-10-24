import { expect, TestBuilder, Logger, owner, FabricCapacityService, retry } from '@trident/e2e-common';
import { HomePage } from '../pages/home.page';
import { ProductSwitcherComponent } from '../components/product_switcher/product_switcher.component';

const { test } = TestBuilder.create()
  .p('homepage', HomePage)
  .s('capacity', FabricCapacityService);

test.describe('P0', () => {
  test.beforeEach(async ({ homepage, page }) => {
    await homepage.gotoHome();
    const productSwitcher = new ProductSwitcherComponent(page);
    await productSwitcher.SelectProduct('Fabric');
  });

  test('Create a workspace containing Taskflow on the homepage', async ({ homepage, page }) => {
    owner('v-ddang');
    await homepage.CreateTaskflow('Basic data analytics');
    await homepage.createworkspacepanel(undefined, 'Test');
    await page.waitForTimeout(30000);
  });
  
});
