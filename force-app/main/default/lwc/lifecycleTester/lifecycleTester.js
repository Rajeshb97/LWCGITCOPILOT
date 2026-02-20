import { LightningElement,track} from 'lwc';
export default class LifecycleTester extends LightningElement {
 @track showChild = false;

    toggleChild() {
        this.showChild = !this.showChild;
        console.log(`Child component is now ${this.showChild ? 'visible' : 'hidden'}`);
    }
}