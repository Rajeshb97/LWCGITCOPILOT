import { LightningElement,wire} from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import SELECTMESSAGECHANNEL from '@salesforce/messageChannel/SelectMessageChannel__c';

export default class Publishecomponent extends LightningElement {
 options = [
        { label: 'Option 1', value: 'Option 1' },
        { label: 'Option 2', value: 'Option 2' },
        { label: 'Option 3', value: 'Option 3' }
    ];
    // Import the message context
    @wire(MessageContext)
    messageContext;
    handleSelection(event) {
        const selectedValue = event.detail.value;
        // Publish the message
        const message = {
            selectedValue: selectedValue
        };
        publish(this.messageContext, SELECTMESSAGECHANNEL, message);
    }
}