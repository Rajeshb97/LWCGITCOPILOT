/**
* @File Name : AccountController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : April 23, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | April 23, 2025 |   | Initial Version
**/

public class AccountController {
	
	@AuraEnabled(cacheable=true)
    public static List<account> getAccounts() {
        return [SELECT Id, Name, Industry, AnnualRevenue FROM Account];
    }
    
	@AuraEnabled(cacheable=true)
    public static List<contact> getContacts(Id accId) {
        return [SELECT Id, Name, AccountID, Email FROM Contact where AccountId = :accId];
    }
}