import { LightningElement,wire} from 'lwc';
import getCasesByContact from '@salesforce/apex/AccountContactLMSController.getCasesByContact';
import { subscribe, MessageContext } from 'lightning/messageService';
import CONTACT_SELECTED from '@salesforce/messageChannel/ContactSelectedMessageChannel__c';

const Columns=[
    { label: 'Case Number', fieldName: 'CaseNumber' },
    { label: 'Subject', fieldName: 'Subject' },
    { label: 'Status', fieldName: 'Status' }
];
export default class CaseSubscriber extends LightningElement {
 cases = [];
    columns = Columns;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.subscribeToContactChannel();
    }

    subscribeToContactChannel() {
        subscribe(this.messageContext, CONTACT_SELECTED, (message) => {
            getCasesByContact({ contactId: message.contactId })
                .then((data) => {
                    this.cases = data;
                });
        });
    }
}