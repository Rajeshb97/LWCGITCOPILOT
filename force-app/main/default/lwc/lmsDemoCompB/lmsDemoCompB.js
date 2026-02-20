import { LightningElement, wire} from 'lwc';
import msgService from '@salesforce/messageChannel/lmsDemo__c';
import {subscribe,unsubscribe,APPLICATION_SCOPE,MessageContext} from "lightning/messageService";
export default class LmsDemoCompB extends LightningElement {
messageReceived;
subscription;
@wire(MessageContext)
  messageContext;
// message listener function
  handleMessage(message) {
    this.messageReceived = message.lmsData.data ? message.lmsData.data : 'No Data Received'
  }
  connectedCallback() {
    this.subscription =subscribe(this.messageContext, msgService, (message) => {this.handleMessage(message)}, { scope: APPLICATION_SCOPE });
  }
  // Handle subscription through button
  subscribeHandler() {
    // subscibe(messageContext, messageChannel, listener, subscriberOption)
    this.subscription = subscribe(this.messageContext, msgService, (message) => {this.handleMessage(message)}, { scope: APPLICATION_SCOPE })
  }
 
  // Handle un-subscription through button
  unsuncribeHandler() {
    unsubscribe(this.subscription)
    this.subscription = null
  }
}