/**
* @File Name : DocumentController .cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : May 16, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | May 16, 2025 |   | Initial Version
**/

public class DocumentController  {
	@AuraEnabled(cacheable=true)
    public static List<DocumentWrapper> getDocuments() {
        List<Document__c> docs = [
            SELECT Id, Name, Category__c,  Size__c, Uploaded_By__r.Name, 
                   CreatedDate
            FROM Document__c
            ORDER BY CreatedDate DESC
            LIMIT 100
        ];
        
        List<DocumentWrapper> results = new List<DocumentWrapper>();
        for (Document__c doc : docs) {
            results.add(new DocumentWrapper(doc));
        }
        return results;
    }
    
    @AuraEnabled
    public static String uploadDocument(
        String title, 
        String Category,
        String fileName, 
        String base64Data
    ) {
        try {
            // Upload file to ContentVersion
            ContentVersion cv = new ContentVersion();
            cv.Title = fileName;
            cv.PathOnClient = fileName;
            cv.VersionData = EncodingUtil.base64Decode(base64Data);
            cv.IsMajorVersion = true;
            insert cv;
            
            // Get ContentDocumentId
            cv = [SELECT ContentDocumentId FROM ContentVersion WHERE Id = :cv.Id];
            
            // Create Document record
            Document__c doc = new Document__c(
                Name = title,
                Category__c = Category, 
                File_Name__c = fileName,
                Size__c = EncodingUtil.base64Decode(base64Data).size(),
                Uploaded_By__c = UserInfo.getUserId()
            );
            insert doc;
            
            // Create sharing record
            ContentDocumentLink cdl = new ContentDocumentLink(
                ContentDocumentId = cv.ContentDocumentId,
                LinkedEntityId = doc.Id,
                ShareType = 'V',
                Visibility = 'AllUsers'
            );
            insert cdl;
            
            return doc.Id;
        } catch (Exception e) {
            throw new AuraHandledException('Error uploading document: ' + e.getMessage());
        }
    }
    
    @AuraEnabled
    public static void deleteDocument(String documentId) {
        try {
            Document__c doc = [SELECT Id FROM Document__c WHERE Id = :documentId];
            delete doc;
        } catch (Exception e) {
            throw new AuraHandledException('Error deleting document: ' + e.getMessage());
        }
    }
    
    public class DocumentWrapper {
        @AuraEnabled public String Id;
        @AuraEnabled public String Title;
        @AuraEnabled public String Category;
        @AuraEnabled public Decimal Size;
        @AuraEnabled public String UploadedByName;
        @AuraEnabled public Datetime CreatedDate;
       // @AuraEnabled public String File_URL__c;
        
        public DocumentWrapper(Document__c doc) {
            this.Id = doc.Id;
            this.Title= doc.Name;
            this.Category= doc.Category__c;
            this.Size = doc.Size__c;
            this.UploadedByName = doc.Uploaded_By__r.Name;
            this.CreatedDate = doc.CreatedDate;
        }
    }
}