import { LocatorHost, Logger } from '@trident/e2e-common';
import {ComponentCommon } from '../component.common';
const logger = new Logger('create-workspace.test');

export class CreateWorkspaceComponent extends ComponentCommon {
    constructor(parent: LocatorHost) {
        super(parent.locator(`tri-create-workspace-blade`));
    }

    readonly descriptionSection = this.locator('.folder-description-box');
    readonly workspaceNameSection = this.getByTestId('workspace-create-name-input');

    readonly contactListSection = this.getByTestId('contact-list-section');
    readonly licenseModeSection = this.getByTestId('license-mode-section');

    readonly advancedButton = this.getByTestId('advanced-button');
    readonly cancelButton = this.locator('.cancel-buttons');
    readonly templateCheckBox = this.locator('.service-app-check-box');
    readonly workspaceCreatePanel = this.page.getByTestId('workspace-create-panel');
    readonly createButton = this.getByTestId('workspace-create-apply-btn');
    readonly proLicenseButton = this.getByTestId('pro-license-button');
    readonly trialLicenseButton = this.licenseModeSection.locator('tri-radio-button[label="CapacityHeader_TrialCapacity"] label[data-testid="tri-radio-button"]');
    readonly defaultDatasetStorageSection = this.getByTestId('default-dataset-storage-section');
    readonly defaultDatasetStorageTitle = this.getByTestId('default-dataset-storage-title');

    readonly learnMoreLink = this.locator('.learn-more-link');
    
    async inputToWrokSpaceName (name: string = `AutoWS_${Date.now()}`){
        const nameBox = this.workspaceCreatePanel.getByTestId('workspace-create-name-input');
        await nameBox.fill(name);
    }

    async createworkspacepanel(name?:string,description?:string){
        await this.inputToWrokSpaceName(name);  
        await this.descriptionSection.fill(description || 'This is a test workspace created by automation');
        await this.advancedButton.click();
        await this.trialLicenseButton.scrollIntoViewIfNeeded();
        await this.trialLicenseButton.click();
        if(!(await this.createButton.isEnabled())){
            logger.info('Create button is not clickable.')
        }
        await this.createButton.click();
    }
}
