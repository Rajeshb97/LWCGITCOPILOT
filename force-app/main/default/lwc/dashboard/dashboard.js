import { LightningElement,track } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import ChartJs from '@salesforce/resourceUrl/ChartJs1';

export default class Dashboard extends LightningElement {
   chart;
    chartData = {
        labels: ['2', '4', '6', '8', '10', '12', '14', '16', '18', '20', '22', '24', '26', '28', '30'],
        datasets: [{
            label: 'Total Hours',
            data: [5, 8, 12, 15, 18, 20, 18, 15, 12, 10, 8, 6, 10, 15, 20],
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    };

    renderedCallback() {
        if (!this.chart) {
            loadScript(this, ChartJs)
                .then(() => {
                    const ctx = this.template.querySelector('[data-id="chart1"]').getContext('2d');
                    this.chart = new window.Chart(ctx, {
                        type: 'line',
                        data: this.chartData,
                        options: {
                            scales: {
                                y: {
                                    beginAtZero: true,
                                    max: 20,
                                    ticks: {
                                        stepSize: 5
                                    }
                                }
                            }
                        }
                    });
                })
                .catch(error => {
                    console.error('Error loading ChartJS', error);
                });
        }
    }

     @track activeTab = 'news';
      get isNewsTabSelected() {
        return this.activeTab === 'news' ? 'true' : 'false';
    }
    get isHolidaysTabSelected() {
        return this.activeTab === 'Holidays' ? 'true' : 'false';
    }
    get isBirthdayTabSelected() {
        return this.activeTab === 'birthday' ? 'true' : 'false';
    }
    get isAnniversariesTabSelected() {
        return this.activeTab === 'anniversaries' ? 'true' : 'false';
    }


    handleTabChange(event) {
        this.activeTab = event.currentTarget.dataset.tab;
    }
}


/*chartJsInitialized = false;
  currentSection = 'dashboard';
  currentTime = '';
    lastInTime = '';
    buttonLabel = 'Check In';
      handleTimeToggle() {
    const current = new Date().toLocaleTimeString('en-US', { hour12: false });

        if (this.buttonLabel === 'Check In') {
            this.lastInTime = current;
            this.currentTime = current; // Update UI immediately for Time In
            this.buttonLabel = 'Check Out';
        } else {
            this.currentTime = current; // Update UI immediately for Time Out
            this.buttonLabel = 'Check In';
            // this.createUserInfoRecord();
        }
        this.saveState(); // Save updated state
  }
  saveState() {
        const state = {
            currentTime: this.currentTime,
            lastInTime: this.lastInTime,
            buttonLabel: this.buttonLabel
        };
        localStorage.setItem('callAgentState', JSON.stringify(state));
    }

    get displayTime() {
        return this.buttonLabel === 'Time In'
            ? `Last out: ${this.lastInTime || 'N/A'}`
            : `Last in: ${this.currentTime || 'N/A'}`;
    }

    // Format the time only (HH:mm:ss)
    formatTime(dateTime) {
        if (!dateTime) return null;
        const [hours, minutes, seconds] = dateTime.split(':');
        return `${hours}:${minutes}:${seconds}`; // Format as HH:mm:ss
    }

    formatDateForSalesforce(date) {
        if (!date || isNaN(date.getTime())) {
            console.error('Invalid date passed to formatDateForSalesforce:', date);
            return null;
        }

        const year = date.getUTCFullYear();
        const month = String(date.getUTCMonth() + 1).padStart(2, '0');
        const day = String(date.getUTCDate()).padStart(2, '0');
        const hours = String(date.getUTCHours()).padStart(2, '0');
        const minutes = String(date.getUTCMinutes()).padStart(2, '0');
        const seconds = String(date.getUTCSeconds()).padStart(2, '0');

        return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.000+0000`;
    }
    
  // This function will run after every render cycle
  renderedCallback() {
    if (this.chartJsInitialized || this.currentSection !== 'dashboard') {
      return; // Only initialize once and only for the dashboard section
    }

    this.chartJsInitialized = true;

    Promise.all([loadScript(this, ChartJs)])
      .then(() => {
        console.log('Chart.js loaded successfully');
        // Ensure that the canvas elements are available after the DOM renders
        const chart1 = this.template.querySelector('[data-id="chart1"]');
        const chart2 = this.template.querySelector('[data-id="chart2"]');

        // Debugging: Check if the canvas elements exist
        if (chart1 && chart2) {
          console.log('Canvas elements found:', chart1, chart2);
          this.renderChart(chart1);
          this.renderChart(chart2);
        } else {
          console.error('Canvas elements not found');
        }
      })
      .catch((error) => {
        console.error('Error loading Chart.js', error);
      });
  }

  renderChart(canvas) {
    // Ensure that the canvas exists before rendering the chart
    if (!canvas) {
      console.error('Canvas is not available for rendering.');
      return;
    }

    console.log('Rendering chart on canvas:', canvas);

    new window.Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Development', 'Design', 'Marketing & Sales', 'Human Resources'],
        datasets: [
          {
            data: [81.57, 63.85, 52.96, 41.29],
            backgroundColor: ['#6366f1', '#22c55e', '#f97316', '#eab308']
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }*/