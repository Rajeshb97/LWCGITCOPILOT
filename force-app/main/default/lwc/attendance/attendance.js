import { LightningElement,track,api} from 'lwc';
export default class Attendance extends LightningElement {


    @track currentStartDate;
    @track currentEndDate;
    
    // Sample data - in a real app, this would come from an Apex controller
    allAttendanceData = {
        '2025-05-12': { 
            date: 'Mon, May 12, 2025',
            inTime: '09:21 AM',
            outTime: '06:21 PM',
            total: '08:59',
            progress: 100,
            progressVariant: 'success'
        },
        '2025-05-13': { 
            date: 'Tue, May 13, 2025',
            inTime: '09:15 AM',
            outTime: '06:30 PM',
            total: '09:15',
            progress: 102,
            progressVariant: 'success'
        },
        '2025-05-14': { 
            date: 'Wed, May 14, 2025',
            inTime: '08:45 AM',
            outTime: '05:45 PM',
            total: '09:00',
            progress: 100,
            progressVariant: 'success'
        },
        '2025-05-15': { 
            date: 'Thu, May 15, 2025',
            inTime: '--',
            outTime: '--',
            total: '--',
            progress: 0,
            progressVariant: 'neutral'
        },
        '2025-05-16': { 
            date: 'Fri, May 16, 2025',
            inTime: '--',
            outTime: '--',
            total: '--',
            progress: 0,
            progressVariant: 'neutral'
        },
        '2025-05-17': { 
            date: 'Sat, May 17, 2025',
            inTime: '',
            outTime: '',
            total: '',
            progress: 0,
            progressVariant: 'neutral'
        }
    };

    connectedCallback() {
        this.initializeCurrentWeek();
    }

    initializeCurrentWeek() {
        const today = new Date('2025-05-15'); // Using fixed date for demo
        const dayOfWeek = today.getDay(); // 0 (Sun) - 6 (Sat)
        const start = new Date(today);
        start.setDate(today.getDate() - dayOfWeek + 1); // Monday
        const end = new Date(start);
        end.setDate(start.getDate() + 6); // Sunday

        this.currentStartDate = start;
        this.currentEndDate = end;
    }

    handlePreviousWeek() {
        this.currentStartDate.setDate(this.currentStartDate.getDate() - 7);
        this.currentEndDate.setDate(this.currentEndDate.getDate() - 7);
        this.currentStartDate = new Date(this.currentStartDate);
        this.currentEndDate = new Date(this.currentEndDate);
    }

    handleNextWeek() {
        this.currentStartDate.setDate(this.currentStartDate.getDate() + 7);
        this.currentEndDate.setDate(this.currentEndDate.getDate() + 7);
        this.currentStartDate = new Date(this.currentStartDate);
        this.currentEndDate = new Date(this.currentEndDate);
    }

    get formattedStartDate() {
        return this.formatDate(this.currentStartDate);
    }

    get formattedEndDate() {
        return this.formatDate(this.currentEndDate);
    }

    formatDate(date) {
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: '2-digit' };
        return date.toLocaleDateString('en-US', options);
    }

    get currentWeekData() {
        if (!this.currentStartDate || !this.currentEndDate) return [];
        
        const days = [];
        const currentDate = new Date(this.currentStartDate);
        
        while (currentDate <= this.currentEndDate) {
            const dateKey = currentDate.toISOString().split('T')[0];
            const formattedDate = this.formatDate(currentDate);
            const dayData = this.allAttendanceData[dateKey] || {
                date: formattedDate,
                inTime: '--',
                outTime: '--',
                total: '--',
                progress: 0,
                progressVariant: 'neutral'
            };
            
            days.push(dayData);
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        return days;
    }

     @api presentCount = 4;
    @api lateCount = 0;
    @api earlyLeftCount = 0;
    @api lateSittingCount = 0;
    @api halfDayCount = 0;
    @api absentCount = 0;
    @api leaveCount = '0(0)';
    @api weekendCount = 2;
    @api holidayCount = 0;

    handleStatusClick(event) {
        const status = event.target.innerText.trim();
        console.log('Status clicked:', status);
        // You can dispatch a custom event here:
        // this.dispatchEvent(new CustomEvent('statuscli
    }
}
   /*@track currentStartDate;
    @track currentEndDate;
    
    
    allAttendanceData = {
        '2025-05-12': { hours: '08:59', total: '08:59' },
        '2025-05-13': { hours: '08:59', total: '08:59' },
        '2025-05-14': { hours: '08:56', total: '08:56' },
        '2025-05-15': { hours: '--', total: '--' },
        '2025-05-16': { hours: '--', total: '--' },
        '2025-05-17': { hours: '', total: '' }
    };

    @track summaryList = [
        { label: 'Present', count: 3 },
        { label: 'Late', count: 0 },
        { label: 'Early Left', count: 0 },
        { label: 'Late Sitting', count: 0 },
        { label: 'Half Day', count: 0 },
        { label: 'Absent', count: 0 },
        { label: 'Leave', count: '0(0)' },
        { label: 'Weekend', count: 2 },
        { label: 'Holiday', count: 0 }
    ];

    connectedCallback() {
        this.initializeCurrentWeek();
    }

    initializeCurrentWeek() {
        const today = new Date('2025-05-15'); 
        const dayOfWeek = today.getDay(); 
        const start = new Date(today);
        start.setDate(today.getDate() - dayOfWeek + 1); 
        const end = new Date(start);
        end.setDate(start.getDate() + 6); 
        this.currentStartDate = start;
        this.currentEndDate = end;
    }

    handlePreviousWeek() {
        this.currentStartDate.setDate(this.currentStartDate.getDate() - 7);
        this.currentEndDate.setDate(this.currentEndDate.getDate() - 7);
        this.currentStartDate = new Date(this.currentStartDate); 
        this.currentEndDate = new Date(this.currentEndDate);
    }

    handleNextWeek() {
        this.currentStartDate.setDate(this.currentStartDate.getDate() + 7);
        this.currentEndDate.setDate(this.currentEndDate.getDate() + 7);
        this.currentStartDate = new Date(this.currentStartDate);
        this.currentEndDate = new Date(this.currentEndDate);
    }

    get formattedStartDate() {
        return this.formatDate(this.currentStartDate);
    }

    get formattedEndDate() {
        return this.formatDate(this.currentEndDate);
    }

    formatDate(date) {
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: '2-digit' };
        return date.toLocaleDateString('en-US', options);
    }

    get currentWeekData() {
        if (!this.currentStartDate || !this.currentEndDate) return [];
        
        const days = [];
        const currentDate = new Date(this.currentStartDate);
        
        while (currentDate <= this.currentEndDate) {
            const dateKey = currentDate.toISOString().split('T')[0];
            const formattedDate = this.formatDate(currentDate);
            
            days.push({
                date: formattedDate,
                hours: this.allAttendanceData[dateKey]?.hours || '--',
                total: this.allAttendanceData[dateKey]?.total || '--'
            });
            
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        return days;*/
    








































































































































     /*@track currentStartDate;
    @track currentEndDate;

    connectedCallback() {
        this.initializeCurrentWeek();
    }

    initializeCurrentWeek() {
        const today = new Date();
        const dayOfWeek = today.getDay(); 
        const start = new Date(today);
        start.setDate(today.getDate() - dayOfWeek + 1); 
        const end = new Date(start);
        end.setDate(start.getDate() + 6);

        this.currentStartDate = start;
        this.currentEndDate = end;
    }

    handlePreviousWeek() {
        this.currentStartDate.setDate(this.currentStartDate.getDate() - 7);
        this.currentEndDate.setDate(this.currentEndDate.getDate() - 7);
        this.currentStartDate = new Date(this.currentStartDate); 
        this.currentEndDate = new Date(this.currentEndDate);
    }

    handleNextWeek() {
        this.currentStartDate.setDate(this.currentStartDate.getDate() + 7);
        this.currentEndDate.setDate(this.currentEndDate.getDate() + 7);
        this.currentStartDate = new Date(this.currentStartDate);
        this.currentEndDate = new Date(this.currentEndDate);
    }

    get formattedStartDate() {
        return this.formatDate(this.currentStartDate);
    }

    get formattedEndDate() {
        return this.formatDate(this.currentEndDate);
    }

    formatDate(date) {
        const options = { year: 'numeric', month: 'short', day: '2-digit' };
        return date.toLocaleDateString('en-US', options);
    }

allAttendanceData = {
        '2025-05-12': { hours: '08:59', total: '08:59' },
        '2025-05-13': { hours: '08:59', total: '08:59' },
        '2025-05-14': { hours: '08:56', total: '08:56' },
        '2025-05-15': { hours: '--', total: '--' },
        '2025-05-16': { hours: '--', total: '--' },
        '2025-05-17': { hours: '', total: '' }
    };

    @track summaryList = [
        { label: 'Present', count: 3 },
        { label: 'Late', count: 0 },
        { label: 'Early Left', count: 0 },
        { label: 'Late Sitting', count: 0 },
        { label: 'Half Day', count: 0 },
        { label: 'Absent', count: 0 },
        { label: 'Leave', count: '0(0)' },
        { label: 'Weekend', count: 2 },
        { label: 'Holiday', count: 0 }
    ];*/

    // ______________________

    /* @track attendanceData = [
        { date: 'Mon, May 5, 2025', inTime: '09:12 AM', outTime: '06:13 PM', total: '09:00', progress: 100 },
        { date: 'Tue, May 6, 2025', inTime: '09:17 AM', outTime: '06:29 PM', total: '09:11', progress: 101 },
        { date: 'Wed, May 7, 2025', inTime: '09:04 AM', outTime: '06:09 PM', total: '09:04', progress: 100 },
        { date: 'Thu, May 8, 2025', inTime: '08:57 AM', outTime: '06:09 PM', total: '09:11', progress: 101 },
        { date: 'Fri, May 9, 2025', inTime: '09:09 AM', outTime: '06:01 PM', total: '08:52', progress: 98 }
    ];

    @track summaryList = [
        { label: 'Present', count: 5 },
        { label: 'Late', count: 0 },
        { label: 'Early Left', count: 0 },
        { label: 'Late Sitting', count: 0 },
        { label: 'Half Day', count: 0 },
        { label: 'Absent', count: 0 },
        { label: 'Leave', count: '0(0)' },
        { label: 'Weekend', count: 2 },
        { label: 'Holiday', count: 0 }
    ];

    get showSummary() {
        return this.summaryList.length > 0;
    }

    @track isModalOpen = false;
    @track requestType = '';

    requestTypes = [
        { label: 'On Duty', value: 'On Duty' },
        { label: 'Requested', value: 'Requested' },
        { label: 'Justify - Late', value: 'Justify - Late' },
        { label: 'Justify - EarlyLeft', value: 'Justify - EarlyLeft' },
        { label: 'Justify - Total Time', value: 'Justify - Total Time' }
    ];

    openModal() {
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    resetForm() {
       }*/