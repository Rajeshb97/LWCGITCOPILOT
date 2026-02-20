import { LightningElement, api, track, wire } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import jsPDFResource from '@salesforce/resourceUrl/jsPDF';
import { NavigationMixin } from 'lightning/navigation';
import { getRecord } from 'lightning/uiRecordApi';
import { CloseActionScreenEvent } from 'lightning/actions';
import getInvoiceDetails from '@salesforce/apex/InvoiceApexController.getInvoiceDetails';

export default class PdfGenerator extends NavigationMixin(LightningElement) {

    @api recordId;

    InvoiceNo;
    Customername;
    Price;
    Quantity;
    Product;

    jsPDFInitialized = false;

    connectedCallback() {
         console.log('📌 Received recordId:', this.recordId);
        if (!this.recordId) {
            console.error('❌ recordId not available!');
            return;
        }
        this.loadInvoiceData();
    }

    loadInvoiceData() {
        getInvoiceDetails({ invoiceId: this.recordId }) 
            .then(result => {
                console.log('✅ Apex result:', JSON.stringify(result));
                this.InvoiceNo = result?.Name || 'N/A';
                this.Customername = result?.Customer_Name__c || 'N/A';
                this.Product = result?.Product_name__c || 'N/A';
                this.Quantity = result?.Quantity__c || 0;
                this.Price = result?.price__c || 0;
                this.isLoading = false;
            })
            .catch(error => {
                console.error('❌ Error fetching invoice data:', error);
                // fallback values for testing
                this.InvoiceNo = 'TEST-123';
                this.Customername = 'Test Customer';
                this.Product = 'Test Widget';
                this.Quantity = 2;
                this.Price = 499;
                this.isLoading = false;
            });
    }

    renderedCallback() {
        if (this.jsPDFInitialized) return;
        this.jsPDFInitialized = true;
        loadScript(this, jsPDFResource)
            .then(() => {
                console.log('jsPDF loaded');
            })
            .catch(error => {
                console.error('Failed to load jsPDF:', error);
            });
    }

    handleClick() {
        this.generatePDF();
        // Close modal if used in Quick Action
        try {
            this.dispatchEvent(new CloseActionScreenEvent());
        } catch (e) {
            console.warn('Not in a modal or Quick Action:', e);
        }
    }

    generatePDF() {
        if (!window.jspdf || !window.jspdf.jsPDF) {
            console.error('jsPDF not available');
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        const pageWidth = doc.internal.pageSize.getWidth();

        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');       
        const title = 'Invoice';
        const titleWidth = doc.getTextWidth(title);
        doc.text(title, (pageWidth - titleWidth) / 2, 10);

        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text('Invoice Date: ' + new Date().toLocaleDateString(), 10, 20);
        doc.text('Customer: ' + (this.Customername || 'N/A'), 10, 30);

        doc.setFont('helvetica', 'bold');
        doc.text('Invoice No', 10, 50);
        doc.text('Item', 60, 50);
        doc.text('Quantity', 110, 50);
        doc.text('Price', 160, 50);

        doc.setFont('helvetica', 'normal');
        doc.text(this.InvoiceNo || 'N/A', 10, 60);
        doc.text(this.Product || 'N/A', 60, 60);
        doc.text(this.Quantity?.toString() || '0', 110, 60);
        doc.text('₹' + (this.Price?.toString() || '0.00'), 160, 60);

        const footer = 'Thank you for your business!';
        const footerWidth = doc.getTextWidth(footer);
        doc.text(footer, (pageWidth - footerWidth) / 2, 90);

        const pdfOutput = doc.output('blob');
        const blobUrl = URL.createObjectURL(pdfOutput);

        const downloadLink = document.createElement('a');
        downloadLink.href = blobUrl;
        downloadLink.download = 'Invoice.pdf';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);

        // Close modal if any
        this.dispatchEvent(new CloseActionScreenEvent());
    }
}