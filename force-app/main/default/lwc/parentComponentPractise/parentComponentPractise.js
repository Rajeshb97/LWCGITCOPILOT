import { LightningElement } from 'lwc';
export default class ParentComponentPractise extends LightningElement {
accountId;
handleChange(event){
    this.accountId= event.target.value;
}
}