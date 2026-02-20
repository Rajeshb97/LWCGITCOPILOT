import { LightningElement,track ,api,wire} from 'lwc';
import getDocuments from '@salesforce/apex/DocumentController.getDocuments';
import deleteDocument from '@salesforce/apex/DocumentController.deleteDocument';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class DocumentNew extends LightningElement {
  @api recordId; // If this component is placed on a record page
    
    // Document form fields
    @track documentCategory = '';
    @track documentTitle = '';
    @track identificationNumber = '';
    @track issueDate = '';
    @track expiryDate = '';
    
    // Table and pagination
    @track documents = [];
    @track displayedDocuments = [];
    @track searchTerm = '';
    @track currentPage = 1;
    @track pageSize = 10;
    @track totalItems = 0;
    
    // Accepted file formats
    acceptedFormats = ['.pdf', '.png', '.jpg', '.jpeg', '.doc', '.docx'];
    // Category picklist options
    @track categoryOptions = [
        { label: 'General', value: 'General' },
        { label: 'Education', value: 'Education' },
        { label: 'Certification', value: 'Certification' }
    ];

        pageSizeOptions = [
        { label: '5', value: 5 },
        { label: '10', value: 10 },
        { label: '20', value: 20 },
        { label: '50', value: 50 }
    ];
    
    columns = [
        { label: 'Document Category', fieldName: 'category', type: 'text' },
        { label: 'Document Title', fieldName: 'title', type: 'text' },
        { label: 'Issue Date', fieldName: 'issueDate', type: 'date' },
        { label: 'Expiry Date', fieldName: 'expiryDate', type: 'date' },
        { label: 'Identification #', fieldName: 'identificationNumber', type: 'text' },
        { label: 'Size', fieldName: 'size', type: 'text' },
        { label: 'Uploaded By', fieldName: 'uploadedBy', type: 'text' },
        { label: 'Status', fieldName: 'status', type: 'text' },
        {
            type: 'action',
            typeAttributes: {
                rowActions: [
                    { label: 'View', name: 'view' },
                    { label: 'Download', name: 'download' },
                    { label: 'Delete', name: 'delete' }
                ]
            }
        }
    ];
      // Wire service to get documents
    @wire(getDocuments, { recordId: '$recordId', searchTerm: '$searchTerm' })
    wiredDocuments(result) {
        this.wiredDocumentsResult = result;
        if (result.data) {
            this.documents = result.data;
            this.totalItems = this.documents.length;
            this.updateDisplayedDocuments();
        } else if (result.error) {
            this.showToast('Error', result.error.body.message, 'error');
        }
    }
    
    // Handle form field changes
    handleCategoryChange(event) {
        this.documentCategory = event.detail.value;
    }
    
    handleTitleChange(event) {
        this.documentTitle = event.target.value;
    }
    
    handleIdNumberChange(event) {
        this.identificationNumber = event.target.value;
    }
    
    handleIssueDateChange(event) {
        this.issueDate = event.target.value;
    }
    
    handleExpiryDateChange(event) {
        this.expiryDate = event.target.value;
    }
    
    // Handle file upload
    handleUpload(event) {
        const uploadedFiles = event.detail.files;
        const documentData = {
            category: this.documentCategory,
            title: this.documentTitle,
            identificationNumber: this.identificationNumber,
            issueDate: this.issueDate,
            expiryDate: this.expiryDate,
            fileId: uploadedFiles[0].documentId
        };
        
        // Here you would call an Apex method to save the document metadata
        createDocument({ documentData: documentData })
           .then(() => {
                 this.showToast('Success', 'Document uploaded successfully', 'success');
                 return refreshApex(this.wiredDocumentsResult);
             })
             .catch(error => {
                 this.showToast('Error', error.body.message, 'error');
             });
        
        // For demo purposes, we'll just refresh the data
        this.showToast('Success', 'Document uploaded successfully', 'success');
        return refreshApex(this.wiredDocumentsResult);
    }
    
    // Handle table row actions
    handleRowAction(event) {
        const action = event.detail.action;
        const row = event.detail.row;
        
        switch (action.name) {
            case 'view':
                this.viewDocument(row.fileId);
                break;
            case 'download':
                this.downloadDocument(row.fileId);
                break;
            case 'delete':
                this.deleteDocument(row.id);
                break;
        }
    }
    
    viewDocument(fileId) {
        // Implement document viewing logic
    }
    
    downloadDocument(fileId) {
        // Implement document download logic
    }
    
    deleteDocument(documentId) {
        deleteDocument({ documentId: documentId })
            .then(() => {
                this.showToast('Success', 'Document deleted successfully', 'success');
                return refreshApex(this.wiredDocumentsResult);
            })
            .catch(error => {
                this.showToast('Error', error.body.message, 'error');
            });
    }
    
    // Pagination methods
    handlePageSizeChange(event) {
        this.pageSize = parseInt(event.detail.value, 10);
        this.currentPage = 1;
        this.updateDisplayedDocuments();
    }
    
    previousPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            this.updateDisplayedDocuments();
        }
    }
    
    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            this.updateDisplayedDocuments();
        }
    }
    
    updateDisplayedDocuments() {
        const start = (this.currentPage - 1) * this.pageSize;
        const end = start + this.pageSize;
        this.displayedDocuments = this.documents.slice(start, end);
    }
    
    // Search functionality
    handleSearch(event) {
        this.searchTerm = event.target.value;
        // The wire service will automatically refresh when searchTerm changes
    }
    
    // Helper to show toast messages
    showToast(title, message, variant) {
        const evt = new ShowToastEvent({
            title: title,
            message: message,
            variant: variant,
        });
        this.dispatchEvent(evt);
    }
    
    // Computed properties for pagination
    get totalPages() {
        return Math.ceil(this.totalItems / this.pageSize);
    }
    
    get isFirstPage() {
        return this.currentPage === 1;
    }
    
    get isLastPage() {
        return this.currentPage >= this.totalPages;
    }






    // handleTitleChange(event) {
    //     this.documentTitle = event.target.value;
    // }

    // handleCategoryChange(event) {
    //     this.category = event.detail.value;
    // }

    // handleFileChange(event) {
    //     const file = event.target.files[0];
    //     if (file) {
    //         this.fileName = file.name;
            
    //         // Read file content (base64 encoded)
    //         const reader = new FileReader();
    //         reader.onload = () => {
    //             const base64 = reader.result.split(',')[1];
    //             this.fileContent = base64;
    //         };
    //         reader.readAsDataURL(file);
    //     }
    // }

    // handleUpload() {
    //     // Validate all required fields
    //     if (!this.documentTitle || !this.category || !this.fileContent) {
    //         this.showToast('Error', 'Please fill all fields and select a file', 'error');
    //         return;
    //     }
        
    //     // Here you would typically call an Apex method to handle the upload
    //     // For now, we'll just show a success message
    //     this.showToast('Success', 'File uploaded successfully', 'success');
        
    //     // Reset form
    //     this.documentTitle = '';
    //     this.category = '';
    //     this.fileName = '';
    //     this.fileContent = null;
        
    //     // Reset file input
    //     this.template.querySelector('lightning-input[type="file"]').value = '';
    // }

    // showToast(title, message, variant) {
    //     const event = new ShowToastEvent({
    //         title: title,
    //         message: message,
    //         variant: variant
    //     });
    //     this.dispatchEvent(event);
    // }
}