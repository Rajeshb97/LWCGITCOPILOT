import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import createPatientRecord from '@salesforce/apex/PatientController.createPatientRecord'; // Apex method to save patient
export default class PatientRegistrationForm extends LightningElement {
  @track patient = {
        Name: '',
        Date_of_Birth__c: '',
        Gender__c: '',
        Phone_Number__c: '',
        Email__c: '',
        Emergency_Contact_Name__c: '',
        Emergency_Contact_Phone__c: '',
        Primary_Language__c: '',
        Medical_Record_Number__c: '',
        	Is_Taking_Medication__c:'false',
        Address__c: '',
        Medical_History__c: '',
        Insurance_Provider__c: '',
        Insurance_Policy_Number__c: ''
    };
      @track isTakingMedication = false;

    genderOptions = [
        { label: 'Male', value: 'Male' },
        { label: 'Female', value: 'Female' },
        { label: 'Other', value: 'Other' }
    ];
     primaryLanguageOptions = [
        { label: 'English', value: 'English' },
        { label: 'Hindi', value: 'Hindi' },
        { label: 'Tamil', value: 'Tamil' },
        { label: 'Telugu', value: 'Telugu' },
        { label: 'Other', value: 'Other' }
    ];
    handleInputChange(event) {
        const field = event.target.dataset.field;
        this.patient[field] = event.target.value;
    }
     handleMedicationToggle(event) {
        this.isTakingMedication = event.target.checked;
        this.patient.Is_Taking_Medication__c = this.isTakingMedication ? 'Yes' : 'No';

        if (!this.isTakingMedication) {
            this.patient.Medication_Record__c = '';
        }
    }

    handleLookupChange(event) {
        const field = event.target.dataset.field;
        this.patient[field] = event.detail.selectedId;
    }
    async handleRegisterPatient() {
        const allValid = [...this.template.querySelectorAll('lightning-input, lightning-textarea, lightning-combobox')]
            .reduce((validSoFar, inputCmp) => {
                inputCmp.reportValidity();
                return validSoFar && inputCmp.checkValidity();
            }, true);

        if (allValid) {
            try {
                const result = await createPatientRecord({ patientData: this.patient });
                this.showToast('Success', 'Patient registered successfully. ID: ' + result, 'success');
                this.resetForm();
            } catch (error) {
                this.showToast('Error', error.body?.message || 'Unexpected error occurred.', 'error');
                console.error('Apex error:', error);
            }
        } else {
            this.showToast('Validation Error', 'Please fill in all required fields correctly.', 'error');
        }
    }

    resetForm() {
        this.patient = {
            Name: '',
            Date_of_Birth__c: '',
            Gender__c: '',
            Phone_Number__c: '',
            Email__c: '',
            Emergency_Contact_Name__c: '',
            Emergency_Contact_Phone__c: '',
            Primary_Language__c: '',
            Medical_Record_Number__c: '',
            Is_Taking_Medication__c:'false',
            Address__c: '',
            Medical_History__c: '',
            Insurance_Provider__c: '',
            Insurance_Policy_Number__c: ''
        };
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}