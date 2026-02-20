import { LightningElement,track} from 'lwc';
import getEvents from '@salesforce/apex/FullCalendarService.getEvents';
import createEvent from '@salesforce/apex/FullCalendarService.createEvent';
import USER_ID from '@salesforce/user/Id';

export default class FullCalendarJs extends LightningElement {
    @track weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    @track weeks = [];
    @track monthLabel = '';
    currentDate = new Date();

    @track isModalOpen = false;

    // Default current user as Assigned To
    @track assignedTo = USER_ID;
    @track location = '';
    @track startDate = '';
    @track endDate = '';
    @track subject = '';
    @track name = ''; // Optional

    connectedCallback() {
        this.generateCalendar(this.currentDate);
    }

    generateCalendar(date) {
        const year = date.getFullYear();
        const month = date.getMonth();
        const todayStr = new Date().toDateString();

        this.monthLabel = date.toLocaleString('default', { month: 'long', year: 'numeric' });

        const firstDay = new Date(year, month, 1);
        const startDay = firstDay.getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        let dayCounter = 1;
        let tempWeeks = [];

        for (let i = 0; i < 6; i++) {
            let week = { id: i, days: [] };

            for (let j = 0; j < 7; j++) {
                if ((i === 0 && j < startDay) || dayCounter > daysInMonth) {
                    week.days.push({ label: '', date: '', events: [], cellClass: '' });
                } else {
                    const thisDate = new Date(year, month, dayCounter);
                    const isToday = thisDate.toDateString() === todayStr;
                    const dateStr = `${year}-${month + 1}-${dayCounter}`;

                    week.days.push({
                        label: dayCounter,
                        date: dateStr,
                        events: [],
                        cellClass: isToday ? 'today-cell' : ''
                    });

                    dayCounter++;
                }
            }

            tempWeeks.push(week);
        }

        getEvents({ startDate: firstDay, endDate: new Date(year, month + 1, 0) })
            .then(data => {
                data.forEach(event => {
                    const eventDate = new Date(event.StartDateTime);
                    const eventDateStr = eventDate.toDateString();
                    const timeStr = this.formatTime(eventDate);

                    tempWeeks.forEach(week => {
                        week.days.forEach(day => {
                            if (
                                day.label &&
                                new Date(year, month, day.label).toDateString() === eventDateStr
                            ) {
                                day.events.push({
                                    id: event.Id,
                                    title: event.Subject,
                                    time: timeStr
                                });
                            }
                        });
                    });
                });

                this.weeks = tempWeeks;
            })
            .catch(error => {
                console.error('Error loading events', error);
            });
    }

    formatTime(date) {
        let hours = date.getHours();
        let minutes = date.getMinutes();
        let ampm = hours >= 12 ? 'p' : 'a';
        hours = hours % 12 || 12;
        return `${hours}${minutes ? ':' + minutes.toString().padStart(2, '0') : ''}${ampm}`;
    }

    prevMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.generateCalendar(this.currentDate);
    }

    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.generateCalendar(this.currentDate);
    }

    goToToday() {
        this.currentDate = new Date();
        this.generateCalendar(this.currentDate);
    }

    openModal() {
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
        this.assignedTo = USER_ID;
        this.location = '';
        this.startDate = '';
        this.endDate = '';
        this.subject = '';
        this.name = '';
    }

    handleInputChange(event) {
        const field = event.target.name;
        this[field] = event.target.value;
    }

   handleSave() {
    if (!this.assignedTo || !this.startDate || !this.endDate || !this.subject) {
        alert('Please fill all required fields: Assigned To, Start Date, End Date, Subject');
        return;
    }

    const start = new Date(this.startDate);
    const end = new Date(this.endDate);

    console.log('Calling Apex to create Event:', {
        assignedTo: this.assignedTo,
        subject: this.subject,
        location: this.location,
        startDate: start,
        endDate: end
    });

    createEvent({
        ownerId: this.assignedTo,
        subject: this.subject,
        location: this.location,
        startDate: start,
        endDate: end
    })
        .then(eventId => {
            alert('✅ Event created with ID: ' + eventId);
            this.closeModal();
            this.generateCalendar(this.currentDate);
        })
        .catch(error => {
            console.error('❌ Error in Apex:', JSON.stringify(error));
            alert('❌ Apex Error: ' + (error.body?.message || 'Unknown error'));
        });
   }
      
}