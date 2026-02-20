import { LightningElement,wire} from 'lwc';
import ACCOUNT_SELECTED from '@salesforce/messageChannel/AccountSelectedMessageChannel__c';
import{subscribe, MessageContext,publish} from 'lightning/messageService';
import getContactsByAccount from '@salesforce/apex/AccountContactLMSController.getContactsByAccount';
import CONTACT_SELECTED from '@salesforce/messageChannel/ContactSelectedMessageChannel__c';
import updateContacts from '@salesforce/apex/AccountContactLMSController.updateContacts';
const COLUMNS = [
    { label: 'Contact Name', fieldName: 'Name' },
    { label: 'Email', fieldName: 'Email' },
    { label: 'Phone', fieldName: 'Phone' },
    {
        type: 'button',
        typeAttributes: {
            label: 'View Cases',
            name: 'view_cases',
            variant: 'brand'
        }
    }   
];
export default class ContactSubscriber extends LightningElement {
 contacts = [];
    columns = COLUMNS;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.subscribeToAccountChannel();
    }

    subscribeToAccountChannel() {
        subscribe(this.messageContext, ACCOUNT_SELECTED, (message) => {
            getContactsByAccount({ accountId: message.accountId })
                .then((data) => {
                    this.contacts = data;
                });
        });
    }

    handleRowAction(event) {
        const contactId = event.detail.row.Id;
        const message = { contactId };
        publish(this.messageContext, CONTACT_SELECTED, message);
    }

    handleSave(event) {
    const fields = event.detail.draftValues;
    updateContacts({ contactsToUpdate: fields })
        .then(() => {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Contacts updated successfully',
                    variant: 'success'
                })
            );
            this.draftValues = [];
            return refreshApex(this.wiredContacts);
        });
    }
}