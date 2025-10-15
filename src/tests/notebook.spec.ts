import { expect, TestBuilder, owner, FabricCapacityService } from '@trident/e2e-common';
import { NotebookPage } from '../pages/notebook/notebook.page';
import { WorkspacePage } from '../pages/workspace.page';
import { PlusNewPanelPage } from '../pages/plus-new-panel.page';

const { test } = TestBuilder.create()
.p('workspacePage', WorkspacePage)
.p('NotebookPage', NotebookPage)
.p('plusNewPanelPage', PlusNewPanelPage)
.s('capacity', FabricCapacityService);;

test.describe(' Typical user scenario test in Microsoft Fabric.',() =>{

    test('setting up test configuration',async({ workspacePage, NotebookPage, page, plusNewPanelPage}) =>{
        owner('v-jiaqihou')

        await NotebookPage.gotoHome()
        // const workspace = await workspacePage.createWorkspace();
        await workspacePage.gotoWorkspace("adTest");

        await workspacePage.openNewItemPanel()
        await plusNewPanelPage.ClickCard('Notebook')

        await page.waitForTimeout(25000)
        
    })
})

 