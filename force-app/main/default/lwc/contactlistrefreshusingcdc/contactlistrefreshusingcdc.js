import { LightningElement,wire,track } from 'lwc';
import { subscribe, unsubscribe, onError } from 'lightning/empApi';
import getContacts from '@salesforce/apex/ContactUpdateCDcController.getContacts';

const CHANNEL = '/data/ContactChangeEvent';

export default class Contactlistrefreshusingcdc extends LightningElement {
 @track contacts = [];
    @track selectedContactId;

    subscription = null;

    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Email', fieldName: 'Email' }
    ];

    @wire(getContacts)
    wiredContacts({ data }) {
        if (data) this.contacts = data;
    }

    connectedCallback() {
        this.subscribeToCDC();
        onError(error => {
            console.error('CDC error:', error);
        });
    }
     
      get selectedRowIds() {
        return this.selectedContactId ? [this.selectedContactId] : [];
    }
    subscribeToCDC() {
        subscribe(CHANNEL, -1, (message) => {
            console.log('CDC event received:', message);
            this.refreshContacts();
        }).then(response => {
            this.subscription = response;
        });
    }

    disconnectedCallback() {
        unsubscribe(this.subscription);
        this.subscription = null;
    }

    refreshContacts() {
        getContacts().then(data => {
            this.contacts = data;
        });
    }

     handleRowSelection(event) {
        const selectedRows = event.detail.selectedRows;
        if (selectedRows.length > 0) {
            this.selectedContactId = selectedRows[0].Id;
        } else {
            this.selectedContactId = null;
        }
    }
}