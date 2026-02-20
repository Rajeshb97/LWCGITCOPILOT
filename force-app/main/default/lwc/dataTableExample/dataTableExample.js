import { LightningElement , wire,track} from 'lwc';
import getCases from '@salesforce/apex/CasefetchController.getCases';
import updateCases from'@salesforce/apex/CasefetchController.updateCases';
import deleteCases from '@salesforce/apex/CasefetchController.deleteCase';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class DataTableExample extends LightningElement {
 @track cases;
 @track draftValue;
 columns = [
    { label: 'Case Number', fieldName: 'CaseNumber', type: 'text', editable:false},
    { label: 'Subject', fieldName: 'Subject', type: 'text', editable:true },
    { label: 'Status', fieldName: 'Status', type: 'text', editable:true },
    { label: 'Priority', fieldName: 'Priority', type: 'text', editable:true},
    {
        type: 'action',
            typeAttributes: {
                rowActions: [
                    { label: 'Delete', name: 'delete' }
                ]
            }
    }
];

 @wire(getCases)
    wiredcases({ data, error }) {
        if (data) {
            this.cases = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.cases = undefined;
        }
    }
    handleSave(event){
        const updatedFields = event.detail.draftValue;
        updateCases({casesToUpdate: updatedFields})
        .then(()=>{
         this.dispatchEvent(
            new ShowToastEvent({
                title: 'success',
                messgae: 'case updated Successfully',
                variant: 'success'
            })
         );
         this.draftValue=[];
         return refreshApex(this.wiredcases);
        })
         .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error updating case',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
      handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;
        if (actionName === 'delete') {
            this.deleteRow(row);
        }
    }
    deleteRow(row) {
        deleteCases({ caseId: row.Id })
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Deleted',
                        message: 'Case deleted successfully',
                        variant: 'success'
                    })
                );
                return refreshApex(this.wiredCases);
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error deleting case',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
}