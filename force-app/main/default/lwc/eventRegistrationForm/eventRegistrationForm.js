import { LightningElement, track, wire } from 'lwc';
import getAvailableEvents from '@salesforce/apex/EventController.getAvailableEvents';
import getRemainingCapacity from '@salesforce/apex/EventCapacityCalculator.getRemainingCapacity';
import { createRecord } from 'lightning/uiRecordApi';
import REG_OBJECT from '@salesforce/schema/Registration__c';
import NAME_FIELD from '@salesforce/schema/Registration__c.Name';
import EMAIL_FIELD from '@salesforce/schema/Registration__c.Email__c';
import EVENT_FIELD from '@salesforce/schema/Registration__c.Event__c';
import STATUS_FIELD from '@salesforce/schema/Registration__c.Status__c';

export default class EventRegistrationForm extends LightningElement {
 @track eventOptions = [];
    @track selectedEventId = '';
    @track participantName = '';
    @track email = '';
    @track message = '';
    @track remainingSeats = null;

    // Optional: Add user access logic here to check profile (can be done via Apex or wire to User)

   @wire(getAvailableEvents)
wiredEvents({ data, error }) {
    if (data) {
        console.log('Fetched events from Apex:', data);
        this.eventOptions = data.map(event => ({
            label: event.Event_Name__c || 'Unnamed Event',
            value: event.Id
        }));
        console.log('Mapped eventOptions for dropdown:', this.eventOptions);
    } else if (error) {
        console.error('Error fetching events:', error);
    }
}

    handleChange(event) {
        const field = event.target.dataset.id;
        if (field === 'name') this.participantName = event.target.value;
        if (field === 'email') this.email = event.target.value;
    }

    handleEventSelect(event) {
        this.selectedEventId = event.detail.value;
        console.log('selectedEventID : ' + this.selectedEventId);
        getRemainingCapacity({ eventId: this.selectedEventId })
            .then(result => {
                this.remainingSeats = result;
            })
            .catch(error => {
                console.error('Error fetching capacity:', error);
                this.remainingSeats = null;
            });
    }

    submitRegistration() {
        if (!this.participantName || !this.email || !this.selectedEventId) {
            this.message = 'Please fill in all fields.';
            return;
        }

        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.participantName;
        fields[EMAIL_FIELD.fieldApiName] = this.email;
        fields[EVENT_FIELD.fieldApiName] = this.selectedEventId;
        fields[STATUS_FIELD.fieldApiName] = 'Registered';

        const recordInput = { apiName: REG_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(() => {
                this.message = 'Registration submitted successfully!';
                this.participantName = '';
                this.email = '';
                this.selectedEventId = '';
                this.remainingSeats = null;
            })
            .catch(error => {
                this.message = `Error: ${error.body.message}`;
                console.error(error);
            });
    }
}