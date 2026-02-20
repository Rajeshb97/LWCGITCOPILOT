import { LightningElement,track,wire } from 'lwc';
import getOpenOpportunities from '@salesforce/apex/OpportunityController.getOpenopportunities';
import getCurrentUser from '@salesforce/apex/UserController123.getCurrentUser';
export default class LifeCycleHooksEX extends LightningElement {
 @track opportunities = [];
    @track error;
    userName = '';
    constructor(){
    //super();
    console.log('constructor: Component is being constructed.');
    }
    connectedCallback() {
        console.log('connectedCallback: Component is being connectedCallback.');
    }
    renderedCallback() {
        console.log('renderedCallback: Component rendered or re-rendered.');
    }

    disconnectedCallback() {
        console.log('disconnectedCallback: Component removed from DOM.');
    }

    @wire(getCurrentUser)
    wiredUser({ error, data }) {
        if (data) {
            this.userName = data.Name;
            console.log('User name retrieved:', this.userName);
        } else if (error) {
            console.error('Error fetching user info:', error);
        }
    }

    @wire(getOpenOpportunities)
    wiredOpportunities({ error, data }) {
        if (data) {
            this.opportunities = data;
            console.log('Opportunities loaded.');
        } else if (error) {
            this.error = error;
            console.error('Error loading opportunities:', error);
        }
    }
}