/**
* @File Name : InvoiceApexController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : July 9, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 9, 2025 |   | Initial Version
**/

public with sharing class InvoiceApexController {
    @AuraEnabled(cacheable=true)
    public static Invoice__c getInvoiceDetails(Id invoiceId) {
        return [
            SELECT Name, Customer_Name__c, Product_name__c, Quantity__c, price__c
            FROM Invoice__c
            WHERE Id = :invoiceId
            LIMIT 1
        ];
    }
}