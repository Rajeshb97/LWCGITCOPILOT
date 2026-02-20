import { LightningElement, track, wire} from 'lwc';
import getContacts from '@salesforce/apex/ContactUpdateCDcController.getContacts';
import { subscribe, MessageContext } from 'lightning/messageService';
import CONTACT_CHANNEL from '@salesforce/messageChannel/ContactChangeChannel__c';
export default class ContactEditor extends LightningElement {
@track contacts = [];
    selectedContact;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.loadContacts();
        this.subscribeToCDC();
    }

    loadContacts() {
        getContacts().then(data => {
            this.contacts = data;
        });
    }

    handleClick(event) {
        const contactId = event.currentTarget.dataset.id;
        this.selectedContact = this.contacts.find(c => c.Id === contactId);
    }

    subscribeToCDC() {
        subscribe(this.messageContext, CONTACT_CHANNEL, (message) => {
            const updatedId = message?.recordIds?.[0];
            const changeType = message?.changeType;

            if (updatedId && changeType === 'UPDATE') {
                this.loadContacts(); // Auto-refresh list
            }
        });
    }
}