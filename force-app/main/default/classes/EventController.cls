/**
* @File Name : EventController .cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : July 3, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 3, 2025 |   | Initial Version
**/

public with sharing class EventController  {
	 @AuraEnabled(cacheable=true)
    public static List<Event__c> getAvailableEvents() {
        return [SELECT Id, Name,Event_Name__c FROM Event__c ];
    }
}