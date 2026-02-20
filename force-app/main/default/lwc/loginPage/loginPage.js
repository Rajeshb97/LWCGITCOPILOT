import { LightningElement, track} from 'lwc';
import bgImage from '@salesforce/resourceUrl/backgroundImage';
import LogoImage from '@salesforce/resourceUrl/LogoBox';
import { NavigationMixin } from 'lightning/navigation';

export default class LoginPage extends NavigationMixin(LightningElement) {
   get backgroundStyle() {
        return `background-image: url('${bgImage}');`;
    }
    get backgroundLogoStyle() {
        return `background-image: url('${LogoImage}');`;
    }
    handleForgotPassword() {
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/s/Forgot Password'
            }
        });
    }

    @track username;
    @track password;
    @track rememberMe;

    handleUsernameChange(event) {
        this.username = event.target.value;
    }

    handlePasswordChange(event) {
        this.password = event.target.value;
    }

    handleRememberMeChange(event) {
        this.rememberMe = event.target.checked;
    }

   handleLogin() {
        checkLogin({ username: this.username, password: this.password })
            .then(result => {
                if (result === 'SUCCESS') {
                    // Redirect to the Home page or custom page
                    window.location.href = '/s/home'; // Modify as per your Experience site
                } else {
                    alert('Invalid credentials');
                }
            })
            .catch(error => {
                console.error('Login error', error);
                alert('Error while logging in');
            });
    }
}