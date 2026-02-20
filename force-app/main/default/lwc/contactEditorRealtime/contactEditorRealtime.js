import { LightningElement ,api, track, wire} from 'lwc';
import getContactById from '@salesforce/apex/ContactController.getContactById';
import updateContactRecord from '@salesforce/apex/ContactController.updateContactRecord';
export default class ContactEditorRealtime extends LightningElement {
@api contactId;
    @track contact;

    @wire(getContactById, { contactId: '$contactId' })
    wiredContact({ error, data }) {
        if (data) {
            this.contact = { ...data };
        }
    }

    handleChange(event) {
        const field = event.target.dataset.id;
        this.contact[field] = event.target.value;
    }

    updateContact() {
        updateContactRecord({ updatedContact: this.contact })
            .then(() => {
                athis.dispatchEvent(new CustomEvent('contactupdated', {
                detail: { contact: this.contact }
            }));
            alert('Contact updated successfully!');
              })
            .catch(error => {
                console.error('Update error', error);
            });
    }
}