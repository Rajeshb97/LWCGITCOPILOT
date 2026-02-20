import { LightningElement,wire } from 'lwc';
import { deleteRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import contactDetails from '@salesforce/apex/ContactDetails.contactList';

// Defines the actions available in each row of the data table.
// Each action has a 'label' (what the user sees) and a 'name' (used to identify the action in code)
const actions = [
   { label: 'Show details', name: 'show_details' },
   { label: 'Delete', name: 'delete' }
   // you can define more actions here
];

// Setting up columns for Lightning Data Table
const COLUMNS = [
   { label: 'First Name', fieldName: 'FirstName' },
   { label: 'Last Name', fieldName: 'LastName' },
   { label: 'Email', fieldName: 'Email'},
   { type: 'action', typeAttributes: { rowActions: actions, menuAlignment: 'right' } }
   // Experiment with menuAlignment values - left, center
];
export default class DataTable extends LightningElement {
// To store data received from Apex and define columns
  data = [];
  columns = COLUMNS;
  
  // Will hold the currently selected row for actions
  selectedRecord;
  
  // Calling the Apex class to fetch contact data
  @wire(contactDetails)
  Contact({ error, data }) {
    if (data) {
      this.data = data;
    }
    else if (error) {
      console.error('Error:', error);
    }
  }
  
  // Handles row actions based on the action type
  handleRowAction(event) {
    const action = event.detail.action.name;
    this.selectedRecord = event.detail.row;
    if (action === 'delete') {
      //Perform custom action here
      this.deleteAccount(this.selectedRecord.Id);
    }
    else if (action === 'show_details') {
      //Perform custom action here
      this.showRecordDetails(this.selectedRecord.LastName);
    }
  }
  
 // Displays details for the selected record
 showRecordDetails(value){
   this.dispatchEvent(
     new ShowToastEvent({
       title: 'Record Selected',
       message: `Record Selected ${value}`,
       variant: 'info',
       mode: 'dismissable'
     })
   );
 }
  
  // Deletes the contact record using Lightning Data Service
  async deleteAccount(recordId) {
    try {
      await deleteRecord(recordId);
      // Show success toast notification
      this.dispatchEvent(
        new ShowToastEvent({
          title: 'Success',
          message: 'Record is deleted',
          variant: 'success'
        })
      );
    } catch (error) {
        const errorMessage = error?.body?.output?.errors?.[0]?.message || 'An error occurred';
        this.dispatchEvent(
          new ShowToastEvent({
          title: 'Error',
          message:  errorMessage,
          variant: 'error'
          })
        )
     }
  }
}