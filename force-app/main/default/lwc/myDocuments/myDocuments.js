import { LightningElement,wire, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getDocuments from '@salesforce/apex/DocumentController.getDocuments';
import uploadDocument from '@salesforce/apex/DocumentController.uploadDocument';
import deleteDocument from '@salesforce/apex/DocumentController.deleteDocument';
export default class MyDocuments extends LightningElement {
    // Form fields
    @track documentTitle = '';
    @track Category = '';
    @track selectedFile;
    @track fileName = '';
    
    // Table data
    @track documents = [];
    @track updateDisplayedDocuments = [];
    @track entriesToShow = 10;
    @track currentPage = 1;
    @track sortBy = 'uploadedDate';
    @track sortDirection = 'desc';

     @track categoryOptions = [
        { label: 'General', value: 'General' },
        { label: 'Education', value: 'Education' },
        { label: 'Certification', value: 'Certification' }
    ];
       columns = [
        { label: 'Document Category', fieldName: 'category', sortable: true },
        { label: 'Document Title', fieldName: 'title', type: 'text', sortable: true },
        { label: 'Size', fieldName: 'size', type: 'text', sortable: true },
        { label: 'Uploaded By', fieldName: 'uploadedBy', type: 'text', sortable: true },
        {
            label: 'Actions',
            type: 'button-icon',
            initialWidth: 75,
            typeAttributes: {
                iconName: 'utility:delete',
                title: 'Delete',
                variant: 'border-filled',
                alternativeText: 'Delete',
                onclick: { fieldName: 'deleteAction' }
            }
        }
    ];
    
    // Load documents on init
    @wire(getDocuments)
    wiredDocuments({ error, data }) {
        if (data) {
            this.documents = data.map(doc => ({
                id: doc.Id,
                category: doc.Category__c,
                title: doc.Name,
                size: this.formatFileSize(doc.Size__c),
                uploadedBy: doc.Uploaded_By__r.Name + ' ' + this.formatDate(doc.CreatedDate),
                uploadedDate: doc.CreatedDate
            }));
            this.updateDisplayedDocuments();
        } else if (error) {
            this.showToast('Error', error.body.message, 'error');
        }
    }
    
    // Handle form field changes
    handleTitleChange(event) {
        this.documentTitle = event.target.value;
    }
    
    handleCategoryChange(event) {
        this.Category = event.target.value;
    }
    handleFileChange(event) {
        this.selectedFile = event.target.files[0];
        this.fileName = this.selectedFile?.name;
        if (!this.documentTitle) {
            this.documentTitle = this.fileName.split('.')[0];
        }
    }
    // Handle upload
    async handleUpload() {
        if (!this.selectedFile) {
            this.showToast('Error', 'Please select a file to upload', 'error');
            return;
        }
        try {
            const base64 = await this.readFile(this.selectedFile);
            const result = await uploadDocument({
                title: this.documentTitle,
                Category: this.Category,
                fileName: this.fileName,
                base64Data: base64.split(',')[1]
            });
            
            this.showToast('Success', 'Document uploaded successfully', 'success');
            this.resetForm();
            // Refresh documents
            this.refreshDocuments();
        } catch (error) {
            this.showToast('Error', error.body.message, 'error');
        }
    }
    
    // Read file as base64
    readFile(file) {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
        });
    }
    
    // Reset form
    resetForm() {
        this.documentTitle = '';
        this.Category = '';
        this.selectedFile = null;
        this.fileName = '';
        this.template.querySelector('input[type="file"]').value = '';
    }
    
    // Handle table sorting
    handleSort(event) {
        const fieldName = event.currentTarget.dataset.field;
        if (this.sortBy === fieldName) {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            this.sortBy = fieldName;
            this.sortDirection = 'asc';
        }
        this.sortDocuments();
    }
    
    sortDocuments() {
        const reverse = this.sortDirection === 'asc' ? 1 : -1;
        this.documents.sort((a, b) => {
            const aValue = a[this.sortBy] || '';
            const bValue = b[this.sortBy] || '';
            return aValue > bValue ? reverse : -reverse;
        });
        this.updateDisplayedDocuments();
    }
    
    // Handle pagination
    handleEntriesChange(event) {
        this.entriesToShow = parseInt(event.target.value, 10);
        this.currentPage = 1;
        this.updateDisplayedDocuments();
    }
    
    updateDisplayedDocuments() {
        const start = (this.currentPage - 1) * this.entriesToShow;
        const end = start + this.entriesToShow;
        this.displayedDocuments = this.documents.slice(start, end);
    }
    
    // Handle document actions
    handleDownload(event) {
        const docId = event.currentTarget.dataset.id;
        const doc = this.documents.find(d => d.id === docId);
        if (doc && doc.fileUrl) {
            window.open(doc.fileUrl, '_blank');
        }
    }
    
    async handleDelete(event) {
        const docId = event.currentTarget.dataset.id;
        try {
            await deleteDocument({ documentId: docId });
            this.showToast('Success', 'Document deleted successfully', 'success');
            this.refreshDocuments();
        } catch (error) {
            this.showToast('Error', error.body.message, 'error');
        }
    }
    
    // Refresh documents
    refreshDocuments() {
        getDocuments()
            .then(data => {
                this.documents = data.map(doc => ({
                    
    id: doc.Id,
    category: doc.Category__c,
    title: doc.Name,
    size: this.formatFileSize(doc.Size__c),
    uploadedBy: (doc.Uploaded_By__r?.Name || 'Unknown') + ' ' + this.formatDate(doc.CreatedDate),
    uploadedDate: doc.CreatedDate
}));
                this.updateDisplayedDocuments();
            })
            .catch(error => {
                this.showToast('Error', error.body.message, 'error');
            });
    }
    
    // Format date
    formatDate(dateString) {
        if (!dateString) return '';
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
    
    // Format file size
    formatFileSize(bytes) {
        if (!bytes) return '0 KB';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1048576) return Math.round(bytes / 1024) + ' KB';
        return (bytes / 1048576).toFixed(1) + ' MB';
    }
    
    // Show toast message
    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({
            title,
            message,
            variant
        }));
    }
}