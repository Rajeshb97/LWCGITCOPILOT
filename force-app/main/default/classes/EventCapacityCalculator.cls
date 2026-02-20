/**
* @File Name : EventCapacityCalculator .cls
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

public with sharing class EventCapacityCalculator {
    @AuraEnabled(cacheable=true)
    public static Integer getRemainingCapacity(Id eventId) {
        if (eventId == null) {
            throw new AuraHandledException('Event Id cannot be null');
        }
        Event__c ev = [
            SELECT Id, Maximum_Capacity__c 
            FROM Event__c 
            WHERE Id = :eventId 
            LIMIT 1
        ];
        decimal  maxCapacity = ev.Maximum_Capacity__c != null ? ev.Maximum_Capacity__c : 0;
        Integer currentRegistrations = [
            SELECT COUNT() 
            FROM Registration__c 
            WHERE Event__c = :eventId
        ];
         Integer remaining = (Integer)(maxCapacity - currentRegistrations);

        return remaining;
    }
}