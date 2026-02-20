/**
* @File Name : ContactDetails .cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : November 10, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | November 10, 2025 |   | Initial Version
**/

public with sharing class ContactDetails  {
	//caching is enabled to improve efficiency and reduce server calls. This helps in a production environment where performance is crucial
 @AuraEnabled(cacheable = true)
 public static List<Contact> contactList(){
  try {
   return [Select Id, FirstName,LastName,Email From Contact  WITH SECURITY_ENFORCED LIMIT 10 ];
  } catch (Exception e) {
   throw new AuraHandledException(e.getMessage());
  }
 }
}