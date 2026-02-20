import { LightningElement, api, track } from 'lwc';
import updateContact from '@salesforce/apex/ContactUpdateCDcController.updateContact';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
export default class EditableContactList extends LightningElement {
   @track contact = {};

    @api
    set selectedContact(value) {
        this.contact = { ...value };
    }

    get selectedContact() {
        return this.contact;
    }

    handleChange(event) {
        const field = event.target.name;
        this.contact[field] = event.target.value;
    }

    handleSave() {
        updateContact({ contact: this.contact })
            .then(() => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Contact updated!',
                        variant: 'success'
                    })
                );
            })
            .catch(error => {
                console.error('Update error:', error);
            });
    }
}