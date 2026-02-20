import { LightningElement, track } from 'lwc';
import getAppointments from '@salesforce/apex/AppointmentController.getAppointments';
import getDoctors from '@salesforce/apex/AppointmentController.getDoctors';
import getDepartments from '@salesforce/apex/AppointmentController.getDepartments';
import createAppointment from '@salesforce/apex/AppointmentController.createAppointment';
import updateAppointment from '@salesforce/apex/AppointmentController.updateAppointment';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class AppointmentScheduler extends LightningElement {

    @track appointments = [];
    @track doctors = [];
    @track departments = [];
    @track selectedDoctor = '';
    @track selectedDepartment = '';
    @track currentDate = new Date();
    @track showModal = false;
    @track newAppointment = { Subject__c: '', Doctor__c: '', Check_In_Time__c: '' };
    currentWeekStart = new Date();

    @track viewMode = 'month'; // 'month' or 'week'

    get isMonthView() {
        return this.viewMode === 'month';
    }

    get isWeekView() {
        return this.viewMode === 'week';
    }

    get monthViewActive() {
        return this.isMonthView ? 'brand' : 'neutral';
    }

    get weekViewActive() {
        return this.isWeekView ? 'brand' : 'neutral';
    }

    connectedCallback() {
        this.loadInitialData();
        this.currentWeekStart.setDate(this.currentWeekStart.getDate() - this.currentWeekStart.getDay());
    }

    async loadInitialData() {
        const [apps, docs, deptValues] = await Promise.all([
            getAppointments(),
            getDoctors(),
            getDepartments()
        ]);
        this.appointments = apps;
        this.doctors = docs.map(doc => ({ label: doc.Name, value: doc.Id }));
        this.departments = deptValues.map(d => ({ label: d, value: d }));
        this.rawDoctors = docs;
    }

    handleDoctorChange(e) {
        this.selectedDoctor = e.detail.value;
    }

    handleDepartmentChange(e) {
        this.selectedDepartment = e.detail.value;
    }

    get filteredAppointments() {
        return this.appointments.filter(app => {
            const doctor = this.rawDoctors.find(d => d.Id === app.Doctor__c);
            const matchDoc = !this.selectedDoctor || app.Doctor__c === this.selectedDoctor;
            const matchDept = !this.selectedDepartment || (doctor && doctor.Department__c === this.selectedDepartment);
            return matchDoc && matchDept;
        });
    }

    get monthYearLabel() {
        return this.currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
    }

    get daysOfWeek() {
        return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    }

    get calendarCells() {
        const cells = [];
        const start = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const firstDay = start.getDay();
        const daysInMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();

        // Previous month's leading days
        const prevMonth = new Date(start);
        prevMonth.setDate(0); // Last day of previous month
        const lastDatePrevMonth = prevMonth.getDate();
        for (let i = firstDay - 1; i >= 0; i--) {
            const date = new Date(start);
            date.setDate(-i);
            cells.push(this.buildCell(date, true));
        }

        // Current month
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(start.getFullYear(), start.getMonth(), i);
            cells.push(this.buildCell(date, false));
        }

        // Fill trailing days to complete week
        while (cells.length % 7 !== 0) {
            const date = new Date(start.getFullYear(), start.getMonth() + 1, cells.length - daysInMonth - firstDay + 1);
            cells.push(this.buildCell(date, true));
        }

        return cells;
    }
    formatTime(datetime) {
        if (!datetime) return '';
        const date = new Date(datetime);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
   buildCell(date, isOtherMonth) {
    const dateStr = date.toISOString().split('T')[0];

    const dayAppointments = this.filteredAppointments
        .filter(a => {
            const apptDateStr = a.Check_In_Time__c?.split('T')[0];
            return apptDateStr === dateStr;
        })
        .map(a => {
            const time = new Date(a.Check_In_Time__c).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            return { ...a, formattedTime: time };
        });

    return {
        day: date.getDate(),
        date: dateStr,
        appointments: dayAppointments,
        className: isOtherMonth ? 'other-month' : 'default-cell'
    };
    }


    showMonthView() {
        this.viewMode = 'month';
    }


    handlePrevMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.currentDate = new Date(this.currentDate);
    }

    handleNextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.currentDate = new Date(this.currentDate);
    }
    get weekDays() {
        const days = [];
        const start = new Date(this.currentWeekStart);
        for (let i = 0; i < 7; i++) {
            const day = new Date(start);
            day.setDate(start.getDate() + i);
            days.push({
                label: day.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }).toUpperCase(),
                value: day.toISOString().split('T')[0]
            });
        }
        return days;
    }

    get weekDateRange() {
        const start = new Date(this.currentWeekStart);
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        const format = d => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        return `${format(start)} – ${format(end)}`;
    }

    get weekSlots() {
        const slots = [];
        for (let i = 0; i <= 23; i++) {
            const hour = i % 12 === 0 ? 12 : i % 12;
            const ampm = i < 12 ? 'am' : 'pm';
            const label = `${hour}${ampm}`;
            slots.push({
                time: label,
                backgroundClass: i % 2 === 0 ? 'even-row' : 'odd-row'
            });
        }
        return slots;
    }

    handlePrevWeek() {
        const prev = new Date(this.currentWeekStart);
        prev.setDate(prev.getDate() - 7);
        this.currentWeekStart = prev;
    }

    handleNextWeek() {
        const next = new Date(this.currentWeekStart);
        next.setDate(next.getDate() + 7);
        this.currentWeekStart = next;
    }

    showWeekView() {
        this.viewMode = 'week';
    }

    get appointmentsByDayAndTime() {
    const map = {};
    this.appointments.forEach(appt => {
        const date = new Date(appt.Check_In_Time__c);
        const key = date.toISOString().split('T')[0] + '-' + date.getHours(); // e.g. "2025-07-15-14"
        if (!map[key]) map[key] = [];
        map[key].push({
            ...appt,
            formattedTime: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
    });
    return map;
    }


    
    // =============
    openCreateModal() {
        this.newAppointment = { Subject__c: '', Doctor__c: '', Check_In_Time__c: '' };
        console.log('Creating Appointment:', JSON.stringify(this.newAppointment));
        this.showModal = true;
    }

    closeModal() {
        this.showModal = false;
    }

    handleChange(event) {
        const field = event.target.dataset.field;
        this.newAppointment[field] = event.detail.value || event.target.value;
    }

    async saveAppointment() {

        try {
            const result = await createAppointment({ appt: this.newAppointment });
            console.log('Creating result:', JSON.stringify(result));
            this.showToast('Success', 'Appointment Created', 'success');
            this.appointments = [...this.appointments, result];
            this.closeModal();
        } catch (error) {
            console.error('Save Error', error);
            this.showToast('Error', 'Failed to create appointment', 'error');
        }
    }
    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}