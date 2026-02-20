import { LightningElement } from 'lwc';
export default class ForgetPassword extends LightningElement {
    emailOrUsername = '';
    
    handleEmailChange(event) {
        this.emailOrUsername = event.target.value;
        
    }
    handleSubmit() {
        console.log('emailOrUsername :' + this.emailOrUsername);
        sendOtp({
            emailOrUsername: this.emailOrUsername
        })
        .then(() => {
            this.showToast('Success', 'OTP sent to your registered email and mobile', 'success');
        })
        .catch(error => {
            this.showToast('Error', error.body.message, 'error');
        });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({
            title,
            message,
            variant
        }));
    }
}