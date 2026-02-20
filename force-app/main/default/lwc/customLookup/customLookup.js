import { LightningElement,api, track } from 'lwc';
import searchRecords from '@salesforce/apex/LookupSearchController.searchRecords';

export default class CustomLookup extends LightningElement {
@api label = 'Search';
    @api placeholder = 'Search...';
    @api objectApiName;
    @api iconName = 'standard:record';

    @track searchKey = '';
    @track records = [];
    @track showDropdown = false;

    get boxClass() {
        return `slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click ${this.showDropdown ? 'slds-is-open' : ''}`;
    }

    handleSearch(event) {
        this.searchKey = event.target.value;
        if (this.searchKey.length > 1) {
            searchRecords({ searchKey: this.searchKey, objectApiName: this.objectApiName })
                .then(result => {
                    this.records = result;
                    this.showDropdown = true;
                })
                .catch(() => {
                    this.records = [];
                    this.showDropdown = false;
                });
        } else {
            this.records = [];
            this.showDropdown = false;
        }
    }

    selectRecord(event) {
        const selectedId = event.currentTarget.dataset.id;
        const selectedRecord = this.records.find(r => r.Id === selectedId);
        this.searchKey = selectedRecord.Name;
        this.showDropdown = false;

        this.dispatchEvent(new CustomEvent('lookupupdate', {
            detail: { selectedId: selectedId }
        }));
    }
}