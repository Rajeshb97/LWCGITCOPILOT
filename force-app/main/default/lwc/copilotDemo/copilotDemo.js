import { LightningElement, wire , track} from 'lwc';
import getCases from '@salesforce/apex/CopilotApexClass.getCases';
import updateCases from '@salesforce/apex/CopilotApexClass.updateCases';
import deleteCases from '@salesforce/apex/CopilotApexClass.deleteCases';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class copilotDemo extends LightningElement {
    @track cases = [];
    @track filteredCases = [];
    @track error = null;
    @track isLoading = false;
    @track draftValues = [];
    @track searchTerm = '';
    @track statusFilter = '';
    @track priorityFilter = '';
    wiredCasesResult;

    columns = [
        { label: 'Case Number', fieldName: 'Id', type: 'url', typeAttributes: { label: { fieldName: 'Id' }, target: '_blank' } },
        { label: 'Subject', fieldName: 'Subject', type: 'text' },
        { label: 'Status', fieldName: 'Status', type: 'picklistColumn', editable: true },
        { label: 'Priority', fieldName: 'Priority', type: 'text', editable: false },
        {
            type: 'action',
            fixedWidth: 100,
            typeAttributes: {
                actions: [
                    { label: 'Edit', name: 'edit' },
                    { label: 'Delete', name: 'delete' }
                ]
            }
        }
    ];

    get caseCount() {
        return this.filteredCases?.length || 0;
    }

    get isEmpty() {
        return !this.isLoading && !this.error && this.cases?.length === 0;
    }

    @wire(getCases)
    wiredCases(result) {
        this.isLoading = true;
        this.wiredCasesResult = result;
        const { error, data } = result;

        if (data) {
            this.cases = data;
            this.error = null;
            this.isLoading = false;
            this.applyFilters();
        } else if (error) {
            this.error = this.formatErrorMessage(error);
            this.cases = [];
            this.filteredCases = [];
            this.isLoading = false;
        }
    }

    handleSearchChange(event) {
        this.searchTerm = event.target.value.toLowerCase();
        this.applyFilters();
    }

    handleStatusFilter(event) {
        this.statusFilter = event.target.value;
        this.applyFilters();
    }

    handlePriorityFilter(event) {
        this.priorityFilter = event.target.value;
        this.applyFilters();
    }

    applyFilters() {
        this.filteredCases = this.cases.filter(caseItem => {
            // Search filter
            const matchesSearch = !this.searchTerm || 
                caseItem.Subject?.toLowerCase().includes(this.searchTerm) ||
                caseItem.Status?.toLowerCase().includes(this.searchTerm) ||
                caseItem.Id?.toLowerCase().includes(this.searchTerm);

            // Status filter
            const matchesStatus = !this.statusFilter || caseItem.Status === this.statusFilter;

            // Priority filter
            const matchesPriority = !this.priorityFilter || caseItem.Priority === this.priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }

    handleRowAction(event) {
        const action = event.detail.action.name;
        const row = event.detail.row;

        switch (action) {
            case 'edit':
                this.handleEditCase(row);
                break;
            case 'delete':
                this.handleDeleteCase(row);
                break;
            default:
                break;
        }
    }

    handleEditCase(row) {
        this.showToast('Info', `Edit functionality for case ${row.Id}`, 'info');
    }

    handleSave(event) {
        const updatedFields = event.detail.draftValues;
        const promises = updatedFields.map(field => {
            return updateCases({
                caseId: field.Id,
                newStatus: field.Status
            });
        });

        Promise.all(promises)
            .then(() => {
                this.draftValues = [];
                this.showToast('Success', 'Cases updated successfully', 'success');
                return refreshApex(this.wiredCasesResult);
            })
            .then(() => {
                this.applyFilters();
            })
            .catch(error => {
                this.showToast('Error', this.formatErrorMessage(error), 'error');
                console.error(error);
            });
    }

    handleDeleteCase(row) {
        if (!confirm(`Are you sure you want to delete case ${row.Id}?`)) {
            return;
        }

        deleteCases({ caseId: row.Id })
            .then(() => {
                this.showToast('Success', 'Case deleted successfully', 'success');
                return refreshApex(this.wiredCasesResult);
            })
            .then(() => {
                this.applyFilters();
            })
            .catch(error => {
                this.showToast('Error', this.formatErrorMessage(error), 'error');
                console.error(error);
            });
    }

    handleRefresh() {
        this.isLoading = true;
        refreshApex(this.wiredCasesResult)
            .then(() => {
                this.applyFilters();
                this.showToast('Success', 'Cases refreshed', 'success');
            })
            .catch(error => {
                this.showToast('Error', this.formatErrorMessage(error), 'error');
            })
            .finally(() => {
                this.isLoading = false;
            });
    }

    handleRetry() {
        this.error = null;
        this.handleRefresh();
    }

    formatErrorMessage(error) {
        if (Array.isArray(error?.body)) {
            return error.body.map(e => e.message).join(', ');
        }
        return error?.body?.message || 'An unexpected error occurred';
    }

    showToast(title, message, variant) {
        const event = new ShowToastEvent({
           title: title,
        message: message,
        variant: variant
        });
        this.dispatchEvent(event);
    }                               
}