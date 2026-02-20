/**
* @File Name : ContactUpdateCDcController.cls
* @Description :contact live refresh
* @Author :
* @Last Modified By :
* @Last Modified On : July 1, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 1, 2025 |   | Initial Version
**/

public class ContactUpdateCDcController {
	
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContacts() {
        return [SELECT Id, FirstName, LastName FROM Contact LIMIT 5];
    }

    @AuraEnabled
    public static void updateContact(Contact contact) {
        update contact;
    }
}