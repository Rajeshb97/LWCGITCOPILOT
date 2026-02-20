/**
* @File Name : LookupSearchController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : July 15, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 15, 2025 |   | Initial Version
**/

public with sharing class LookupSearchController {
	 @AuraEnabled(cacheable=true)
    public static List<SObject> searchRecords(String searchKey, String objectApiName) {
        searchKey = '%' + searchKey + '%';
        String query = 'SELECT Id, Name FROM ' + objectApiName + ' WHERE Name LIKE :searchKey LIMIT 10';
        return Database.query(query);
    }
}