import { LightningElement, track ,api} from 'lwc';
export default class CarSearch extends LightningElement {

    @api makeModel;
    @api monthlyRental;

    // Track the current search filters (Now we initialize them with the public properties)
    searchFilters = {
        makeModel: this.makeModel || '', // Use the value from @api or default to empty string
        monthlyRental: this.monthlyRental || '' 
    };

    // Define the options for the Monthly Rental dropdown
    rentalOptions = [
        { label: 'Any', value: '' },
        { label: 'Under $200', value: 'under-200' },
        { label: '$200 - $400', value: '200-400' },
        { label: '$400 - $600', value: '400-600' },
        { label: 'Over $600', value: 'over-600' }
    ];

    // Handler when the Make & Model input changes
    handleMakeModelChange(event) {
        this.searchFilters.makeModel = event.target.value;
    }

    // Handler when the Monthly Rental dropdown changes
    handleRentalChange(event) {
        this.searchFilters.monthlyRental = event.detail.value;
    }

    // Handler when the form is submitted (Find Cars button is clicked)
    handleSearch(event) {
        event.preventDefault(); // Stop the form from submitting the traditional way
        console.log('Search filters: ', JSON.stringify(this.searchFilters));

        // Create a custom event to send the search filters to a parent component
        const searchEvent = new CustomEvent('search', {
            detail: { ...this.searchFilters } // Send a copy of the filters
        });
        this.dispatchEvent(searchEvent);
    }
}