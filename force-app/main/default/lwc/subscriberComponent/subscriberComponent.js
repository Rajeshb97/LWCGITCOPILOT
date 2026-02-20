import { LightningElement,wire} from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import SELECTMESSAGECHANNEL from '@salesforce/messageChannel/SelectMessageChannel__c';
export default class SubscriberComponent extends LightningElement {
    selectedValue;
    @wire(MessageContext)
    messageContext;
    connectedCallback() {
        this.subscribeToMessageChannel();
    }
    subscribeToMessageChannel() {
        subscribe(this.messageContext, SELECTMESSAGECHANNEL, (message) => {
            this.handleMessage(message);
        });
    }
    handleMessage(message) {
        this.selectedValue = message.selectedValue;
    }
}