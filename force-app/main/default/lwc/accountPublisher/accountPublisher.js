import { LightningElement,wire } from 'lwc';
import{publish,MessageContext} from 'lightning/messageService';
import getAccounts from '@salesforce/apex/AccountContactLMSController.getAccounts';
import ACCOUNT_SELECTED from '@salesforce/messageChannel/AccountSelectedMessageChannel__c';

const columns=[
    {label:'Account Name', fieldName: 'Name'},
    {
        type:'button',
        typeAttributes:{
            label: 'View Contacts',
            name : 'view_contacts',
             variant: 'brand'
        }
    }
];
export default class AccountPublisher extends LightningElement {
   accounts;
    columns = columns;

    @wire(MessageContext)
    messagecontext;

    @wire(getAccounts)
    wiredAccounts({data}){
        if(data){
            this.accounts = data;
        }
    }
    handleRowAction(event){
        const accountId=event.detail.row.Id;
        const message={accountId};
        publish(this.messagecontext,ACCOUNT_SELECTED,message);
    }

}