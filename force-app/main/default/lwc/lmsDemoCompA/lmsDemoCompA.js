import { LightningElement , wire} from 'lwc';
import {publish, MessageContext} from 'lightning/messageService';
import ACCOUNT_SELECTED_MESSAGE from '@salesforce/messageChannel/lmsDemo__c';
export default class LmsDemoCompA extends LightningElement {
@wire(MessageContext)
messageContext

inputMessage='';
handleInputChange(event){
this.inputMessage= event.target.value
}
publishMessage(){
    const Message={
        lmsData: {
        data: this.inputMessage
      }
    }
    publish(this.messageContext,ACCOUNT_SELECTED_MESSAGE,Message);
}
}