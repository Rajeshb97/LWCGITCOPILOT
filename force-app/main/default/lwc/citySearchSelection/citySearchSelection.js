import { LightningElement } from 'lwc';
export default class CitySearchSelection extends LightningElement {
    handleCitySelect(event) {
        const selectedCity = event.target.textContent;
        // Dispatch a custom event with the selected city
        this.dispatchEvent(new CustomEvent('cityselect', {
            detail: { city: selectedCity },
            bubbles: true
        }));
    }
}