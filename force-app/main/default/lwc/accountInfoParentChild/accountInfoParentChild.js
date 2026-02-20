import { LightningElement,api} from 'lwc';
export default class AccountInfoParentChild extends LightningElement {
 @api recordId = '001dM00002G1PfAQAV'; // Example Account Id

    handleContactAdded(event) {
        let contName = event.detail.name;
        alert('New contact added:'+contName);
    }
}