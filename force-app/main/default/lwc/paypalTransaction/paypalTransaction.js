import { LightningElement,track } from 'lwc';
import createPayPalOrder from '@salesforce/apex/PayPalService.createPayPalOrder';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class PaypalTransaction extends LightningElement {
   @track amount;

    handleChange(event) {
        this.amount = event.target.value;
    }

    handlePayment() {
        if (!this.amount || this.amount <= 0) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: 'Please enter a valid amount greater than 0',
                    variant: 'error'
                })
            );
            return;
        }

        createPayPalOrder({ amount: this.amount })
            .then(result => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Payment processed successfully. Transaction ID: ' + result.id,
                        variant: 'success'
                    })
                );
                // Reset amount after successful payment
                this.amount = null;
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error processing payment',
                        message: error.body.message || error.message,
                        variant: 'error'
                    })
                );
            });
    }
}