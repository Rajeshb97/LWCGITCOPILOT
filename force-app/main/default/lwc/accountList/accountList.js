import { LightningElement,wire } from 'lwc';
import getAccount from '@salesforce/apex/AccountController.getAccounts';
import {publish, MessageContext} from 'lightning/messageService';
import ACCOUNT_SELECTED_MESSAGE from '@salesforce/messageChannel/messageChannels__c';

export default class AccountList extends LightningElement {
  accounts;
  @wire(MessageContext)
  messageContext;
  @wire(getAccount)
  wiredAccount({error,data}){
    if(data){
        this.accounts= data;
    }else if (error) {
      console.error('Error fetching accounts:', error);
    }
  }
  handleAccountSelection(event){
    console.log('Error fetching accounts:');
    const accountId = event.currentTarget.dataset.id;
console.log(accountId);
    const message={
        recordId : accountId
    };
    publish(this.messageContext, ACCOUNT_SELECTED_MESSAGE, message);
  }
}