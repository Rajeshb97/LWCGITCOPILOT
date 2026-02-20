/**
* @File Name : ContactController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : June 16, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | June 16, 2025 |   | Initial Version
**/

public class ContactController {
	@AuraEnabled(cacheable=true)
    public static List<Contact> getAllContacts() {
        return [SELECT Id, Name, Email, Phone FROM Contact LIMIT 10];
    }

    @AuraEnabled(cacheable=true)
    public static Contact getContactById(Id contactId) {
        return [SELECT Id, Name, Email, Phone FROM Contact WHERE Id = :contactId];
    }

    @AuraEnabled
    public static void updateContactRecord(Contact updatedContact) {
        update updatedContact;
    }
}