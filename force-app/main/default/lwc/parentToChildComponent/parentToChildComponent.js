import { LightningElement,api,wire } from 'lwc';
import getcontacts from '@salesforce/apex/AccountController.getContacts';

export default class ParentToChildComponent extends LightningElement {
@api accountId;   // Received from parent

    contacts;
    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Email', fieldName: 'Email' }
    ];

    @wire(getcontacts, { accId: '$accountId' })
    wiredContacts({ error, data }) {
        if (data) {
            this.contacts = data;
        } else if (error) {
            this.contacts = [];
        }
    }
}