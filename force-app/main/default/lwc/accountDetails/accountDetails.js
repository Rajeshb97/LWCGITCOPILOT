import { LightningElement, wire } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import ACCOUNT_SELECTED_MESSAGE from '@salesforce/messageChannel/messageChannels__c';
import { getRecord } from 'lightning/uiRecordApi';

export default class AccountDetails extends LightningElement {
    accountId;
    account;
    nameValue;
    industryValue;
    annualRevenueValue;
    subscription = null;
 
  @wire(MessageContext)
    messageContext;
    connectedCallback() {
        this.subscribeToMessageChannel();
    }
    subscribeToMessageChannel() {
       
        //if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                ACCOUNT_SELECTED_MESSAGE,
                (message) => this.handleMessage(message)
            );
             console.log('subscription' , this.subscription);
       //}
    }
     handleMessage(message) {
        this.accountId = message.recordId;
        console.log('Selected Account Id:', this.accountId);
    }

    @wire(getRecord, { recordId: '$accountId', fields: ['Account.Name', 'Account.Industry', 'Account.AnnualRevenue' ] })
    wiredAccount({ error, data }) {
        if (data) {
            this.account = data;
            this.nameValue = this.account.fields.Name ? (this.account.fields.Name.displayValue || this.account.fields.Name.value) : '';
            this.industryValue = this.account.fields.Industry ? (this.account.fields.Industry.displayValue || this.account.fields.Industry.value) : '';
            this.annualRevenueValue = this.account.fields.AnnualRevenue ? (this.account.fields.AnnualRevenue.displayValue || this.account.fields.AnnualRevenue.value) : '';
        } else if (error) {
            console.error('Error loading account details:', error);
        }
    }
}