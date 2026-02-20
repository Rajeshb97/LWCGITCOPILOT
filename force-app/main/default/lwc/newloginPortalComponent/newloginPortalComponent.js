import { LightningElement, track } from 'lwc';
import myImage from '@salesforce/resourceUrl/myImage';

export default class NewloginPortalComponent extends LightningElement {
imageUrl = myImage;

 username = '';
 password = '';
  
  handleUserName(event) {
        this.username = event.target.value;
        
    }
  handlePassword(event){
        this.password = event.target.value;
    }
  handleLogin() {
        console.log('Logging in with:'+ this.username, this.password);
  }

    handleForgotPassword(event) {
        event.preventDefault();
        this.password = event.target.value;
        console.log('Forgot password clicked');
    }
}