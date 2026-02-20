/**
* @File Name : docControl.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : May 19, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | May 19, 2025 |   | Initial Version
**/

public class docControl {
 @AuraEnabled(cacheable=true)
    public static List<DocumentWrapper> getDocuments(Id recordId, String searchTerm) {
        List<DocumentWrapper> documents = new List<DocumentWrapper>();
        
        String query = 'SELECT Id, Name, Category__c, Title__c, Issue_Date__c, Expiry_Date__c, ' + 
                      'Identification_Number__c, Size__c, Uploaded_By__c, Status__c, ContentDocumentId ' +
                      'FROM Document__c ';
        
        if (recordId != null) {
            // If component is on a record page, filter by related record
            String objectType = recordId.getSObjectType().getDescribe().getName();
            if (objectType == 'Account') {
                query += 'WHERE Account__c = :recordId ';
            } else if (objectType == 'Contact') {
                query += 'WHERE Contact__c = :recordId ';
            }
            // Add more object types as needed
        }
        
        if (String.isNotBlank(searchTerm)) {
            query += (query.contains('WHERE') ? 'AND ' : 'WHERE ') + 
                     '(Title__c LIKE \'%' + String.escapeSingleQuotes(searchTerm) + '%\' OR ' +
                     'Category__c LIKE \'%' + String.escapeSingleQuotes(searchTerm) + '%\') ';
        }
        
        query += 'ORDER BY CreatedDate DESC';
        
        for (Document__c doc : Database.query(query)) {
            documents.add(new DocumentWrapper(doc));
        }
        
        return documents;
    }
    
    @AuraEnabled
    public static void deleteDocument(Id documentId) {
        if (Schema.sObjectType.Document__c.isDeletable()) {
            Document__c doc = [SELECT Id FROM Document__c WHERE Id = :documentId];
            delete doc;
            
            // Also delete the associated ContentDocument if needed
            // if (doc.ContentDocumentId != null) {
            //     ContentDocument cd = [SELECT Id FROM ContentDocument WHERE Id = :doc.id];
            //     delete cd;
            // }
        } else {
            throw new AuraHandledException('You do not have permission to delete documents.');
        }
    }
    
    // Wrapper class to handle document data
    public class DocumentWrapper {
        @AuraEnabled public String id;
        @AuraEnabled public String category;
        @AuraEnabled public String title;
        @AuraEnabled public Date issueDate;
        @AuraEnabled public Date expiryDate;
        @AuraEnabled public String identificationNumber;
        @AuraEnabled public String size;
        @AuraEnabled public String uploadedBy;
        @AuraEnabled public String status;
        @AuraEnabled public String fileId;
        
        public DocumentWrapper(Document__c doc) {
            this.id = doc.Id;
            this.category = doc.Category__c;
            this.title = doc.Name;
            // this.issueDate = doc.Issue_Date__c;
            // this.expiryDate = doc.Expiry_Date__c;
            // this.identificationNumber = doc.Identification_Number__c;
            // //this.size = doc.Size__c;
            this.uploadedBy = doc.Uploaded_By__c;
            this.status = doc.Status__c;
            //this.fileId = doc.ContentDocumentId;
        }
    }
}