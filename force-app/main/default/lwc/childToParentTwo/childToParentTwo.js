import { LightningElement } from 'lwc';
export default class ChildToParentTwo extends LightningElement {
contactName;
handleChange(event){
    this.contactName = event.target.value;
}
sendToParent(){
    const myEvent= new CustomEvent('contactcreated',{
        detail:this.contactName
    });
    this.dispatchEvent(myEvent);
}
}