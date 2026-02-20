import {LightningElement, api} from 'lwc'
import { NavigationMixin } from 'lightning/navigation'
import updateCaseOwner from '@salesforce/apex/CaseController.updateMyCases'

export default class FicStartProcessing extends  NavigationMixin(LightningElement) {

    @api buttonValue;
    @api tab;
    @api cases;

    handleChangeCaseOwner(event) {
        updateCaseOwner({caseId : this.cases[0].Id});
        this[NavigationMixin.Navigate]({
            type : 'standard__recordPage',
            attributes : {
                recordId : this.cases[0].Id,
                actionName : 'view'
            }
        });
    }

    disableValue(event) {
        return this.queueWithActiveValue.get(event.target.title);
    }
}