import { LightningElement } from 'lwc';
export default class ChildToParentOne extends LightningElement {
contactName;
handleContactCreated(event){
    this.contactName = event.detail;
}
}