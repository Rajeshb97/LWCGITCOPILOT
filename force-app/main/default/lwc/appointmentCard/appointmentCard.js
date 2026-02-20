import { LightningElement,api} from 'lwc';
export default class AppointmentCard extends LightningElement {
@api appointment;

handleDragStart(event){
    event.dataTransfer.setData('appointmentId',this.appointment.Id);
}
}