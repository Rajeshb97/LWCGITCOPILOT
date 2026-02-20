import { LightningElement, track } from 'lwc';
import createUser from '@salesforce/apex/UserController.createUser';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
export default class PortalRegistration extends LightningElement {
    @track fullName;
    @track email;
    @track mobile;
    @track dob;
    @track address = {
        street: '',
        city: '',
        state: '',
        country: '',
        zip: ''
    };

    handleAddressChange(event) {
        this.address = {
            street: event.detail.street,
            city: event.detail.city,
            state: event.detail.province,
            country: event.detail.country,
            zip: event.detail.postalCode
        };
        console.log('address : ' +  this.address);
    }

    handleInputChange(event) {
        this[event.target.name] = event.target.value;
    }

   async handleRegister() {
        try {
            await createUser({
                fullName: this.fullName,
                email: this.email,
                mobile: this.mobile,
                street: this.address.street,
                city: this.address.city,
                state: this.address.state,
                country: this.address.country,
                postalCode: this.address.zip,
                dob: this.dob
            });
            
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Registration complete! Check your email.',
                    variant: 'success'
                })
            );
        } catch (error) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: error.body.message,
                    variant: 'error'
                })
            );
        }
   }
}