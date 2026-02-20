public with sharing class AccountContactLMSController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts() {
        return [SELECT Id, Name FROM Account LIMIT 10];
    }

    @AuraEnabled
    public static List<Contact> getContactsByAccount(Id accountId) {
        return [SELECT Id, Name, Email, Phone FROM Contact WHERE AccountId = :accountId];
    }
	    @AuraEnabled
    public static List<Case> getCasesByContact(Id contactId) {
        return [SELECT Id, CaseNumber, Subject, Status FROM Case WHERE ContactId = :contactId];
    }
	@AuraEnabled
public static void updateContacts(List<Contact> contactsToUpdate) {
    update contactsToUpdate;
}
}