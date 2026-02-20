/**
* @File Name : ContactParentChildController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : July 11, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 11, 2025 |   | Initial Version
**/

public with sharing class ContactParentChildController {
	@AuraEnabled(cacheable=true)
	public static list<Contact> getcontactByAccountId(Id accountId){
       return [select id,name,email from contact where AccountId= : accountId Limit 10];
	}
	@AuraEnabled
	public static Contact createContact(string name,string email,Id AccountId){
		List<String> nameParts = name != null ? name.split(' ') : new List<String>();
        String firstName = nameParts.size() > 0 ? nameParts[0] : 'Unknown';
        String lastName = nameParts.size() > 1 ? nameParts[1] : 'User';

        Contact newContact = new Contact(
            FirstName = firstName,
            LastName = lastName,
            Email = email,
            AccountId = accountId
        );
		insert newContact;
		return newContact;
	}
}