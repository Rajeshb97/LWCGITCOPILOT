import { LightningElement, api, wire, track } from 'lwc';
import getContactsByAccountId from '@salesforce/apex/ContactParentChildController.getcontactByAccountId';
import createContact  from '@salesforce/apex/ContactParentChildController.createContact';

export default class ContactListParentToChild extends LightningElement {
     @api accountId;
    @track contacts = [];
    newContactName = '';
    newContactEmail = '';

    @wire(getContactsByAccountId, { accountId: '$accountId' })
    wiredContacts({ error, data }) {
        if (data) {
            this.contacts = data;
        } else if (error) {
            console.error(error);
        }
    }

    handleNameChange(event) {
        this.newContactName = event.target.value;
    }

    handleEmailChange(event) {
        this.newContactEmail = event.target.value;
    }

    async addContact() {
        try {
            const newContact = await createContact({ 
                name: this.newContactName, 
                email: this.newContactEmail, 
                accountId: this.accountId 
            });

            this.contacts = [...this.contacts, newContact]; // Refresh UI

            this.dispatchEvent(new CustomEvent('contactadded', {
                detail: { name: this.newContactName }
            }));

            this.newContactName = '';
            this.newContactEmail = '';
        } catch (error) {
            console.error('Error adding contact:', error);
        }
    }
}