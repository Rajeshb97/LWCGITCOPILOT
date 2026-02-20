import { LightningElement, track} from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class CarPortalLogin extends NavigationMixin(LightningElement) {

    @track showLogin = true;
    @track isRental = true;
    @track isLessor = false;

    // Form fields
    fullName = '';
    email = '';
    mobile = '';
    address = '';
    dob = '';
    drivingLicense = '';
    password = '';

    // Switch between login and register forms
    switchToRegister() {
        this.showLogin = false;
    }

    switchToLogin() {
        this.showLogin = true;
    }

    // Handle user type selection
    handleUserTypeChange(event) {
        const userType = event.target.value;
        this.isRental = (userType === 'Rental');
        this.isLessor = (userType === 'Lessor');
        // Clear driving license when switching to Lessor
        if (this.isLessor) {
            this.drivingLicense = '';
        }

    }

    // Handle login
    async handleLogin() {
        try {
            // Add login logic here
            const isAuthenticated = await this.authenticateUser();
            
            if (isAuthenticated) {
                this.navigateToPortal();
            }
        } catch (error) {
            this.showError('Login failed: ' + error.message);
        }
    }

    // Handle registration
    async handleRegister() {
        try {
            if (this.validateRegistration()) {
                const userId = await this.createUser();
                this.showSuccess('Account created successfully!');
                this.switchToLogin();
            }
        } catch (error) {
            this.showError('Registration failed: ' + error.message);
        }
    }

    // Validate registration form
    validateRegistration() {
        const inputs = this.template.querySelectorAll('lightning-input, lightning-textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (input.required && !input.value) {
                isValid = false;
                input.setCustomValidity('This field is required');
            } else {
                input.setCustomValidity('');
            }
            input.reportValidity();
        });

        return isValid;
    }

    // Navigate to appropriate portal
    navigateToPortal() {
        const portalType = this.isRental ? 'rental' : 'lessor';
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: `/${portalType}-portal/dashboard`
            }
        });
    }

    showError(message) {
        // Implement error toast
        console.error('Error:', message);
    }

    showSuccess(message) {
        // Implement success toast
        console.log('Success:', message);
    }
}