import { LightningElement,api } from 'lwc';
export default class CalendarView extends LightningElement {

   @api appointments;

    handleDrop(event) {
        const droppedId = event.dataTransfer.getData("appointmentId");
        const newTime = event.target.dataset.time;
        const newSlot = event.target.dataset.slot;

        const updated = { Id: droppedId, Check_In_Time__c: newTime };
        this.dispatchEvent(new CustomEvent('appointmentdrop', { detail: updated }));
    }

    allowDrop(event) {
        event.preventDefault();
    }
}