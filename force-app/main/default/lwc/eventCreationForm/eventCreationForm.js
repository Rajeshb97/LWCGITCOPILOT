import { LightningElement, track  } from 'lwc';
import EVENT_OBJECT from '@salesforce/schema/Event__c';
import NAME_FIELD from '@salesforce/schema/Event__c.Event_Name__c';
import DATE_FIELD from '@salesforce/schema/Event__c.Event_Date__c';
import LOCATION_FIELD from '@salesforce/schema/Event__c.Location__c';
import CAPACITY_FIELD from '@salesforce/schema/Event__c.Maximum_Capacity__c';

import { createRecord } from 'lightning/uiRecordApi';

export default class EventCreationForm extends LightningElement {
@track eventName = '';
    @track eventDate = '';
    @track location = '';
    @track capacity = '';
    @track message = '';

    handleInputChange(event) {
        const field = event.target.dataset.id;
        this[field] = event.target.value;
    }

    createEvent() {
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.eventName;
        fields[DATE_FIELD.fieldApiName] = this.eventDate;
        fields[LOCATION_FIELD.fieldApiName] = this.location;
        fields[CAPACITY_FIELD.fieldApiName] = parseInt(this.capacity, 10);

        const recordInput = { apiName: EVENT_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(result => {
                this.message = `result: "${this.eventName}" created successfully!`;
                this.eventName = '';
                this.eventDate = '';
                this.location = '';
                this.capacity = '';
            })
            .catch(error => {
                this.message = `Error: ${error.body.message}`;
            });
    }
}