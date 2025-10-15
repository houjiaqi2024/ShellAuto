import { LocatorHost, Logger } from '@trident/e2e-common';
import { ComponentCommon } from '../component.common';

const logger = new Logger('product-switcher');
export class ProductSwitcherComponent extends ComponentCommon {
    constructor(parent: LocatorHost) {
        super(parent.getByTestId('tri-product-switcher'));
    }
    // readonly productSwitcherWorkloadPanel = this.page.getByTestId('workload-select-panel');
    // readonly productSwitcherDataEngineeringIcon = this.page.getByTestId('product data-engineering').locator('tri-svg-icon').locator('img');
    // readonly productSwitcherExtensionApiPlaygroundName = this.page.getByTestId('product api-playground').getByTestId('workload-name');
    
    readonly productSwitcherPowerBIButton = this.page.getByTestId('product power-bi');
    readonly productSwitcherFabricButton = this.page.getByTestId('product fabric-developer');
    readonly productSwitcherIconButton = this.page.getByTestId('tri-product-switcher');

    async SelectProduct(productName: string) {
        const productMap: Record<string, any> = {
            'Power BI': this.productSwitcherPowerBIButton,
            'Fabric': this.productSwitcherFabricButton,
        };
        const target = productMap[productName];
        if (!target) {
            logger.info(`Unknown product name: "${productName}". Please check the spelling.`);
        }
        await this.productSwitcherIconButton.click();
        await target.waitFor({ state: 'visible', timeout: 30000 });
        await target.click();
}
};

