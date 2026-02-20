trigger RegistrationTrigger on Registration__c (after insert) {
    Switch on trigger.operationType{
        when After_Insert{
            Set<Id> eventIds = new Set<Id>();
            for (Registration__c reg : Trigger.new) {
                if (reg.Event__c != null) {
                    eventIds.add(reg.Event__c);
                }
            }
            if (!eventIds.isEmpty()) {
                List<Event__c> eventsToUpdate = new List<Event__c>();
                Map<Id, Event__c> eventMap = new Map<Id, Event__c>(
                    [SELECT Id, Maximum_Capacity__c, Status__c FROM Event__c WHERE Id IN :eventIds]
                );
                Map<Id, Integer> regCountMap = new Map<Id, Integer>();
                for (Registration__c reg : Trigger.new) {
                    if (reg.Event__c != null) {
                        if (regCountMap.containsKey(reg.Event__c)) {
                            regCountMap.put(reg.Event__c, regCountMap.get(reg.Event__c) + 1);
                        } else {
                            regCountMap.put(reg.Event__c, 1);
                        }
                    }
                }
                for (Id eventId : regCountMap.keySet()) {
                    Event__c event = eventMap.get(eventId);
                    Integer regCount = regCountMap.get(eventId);
                    if (event != null) {
                        event.Maximum_Capacity__c = (event.Maximum_Capacity__c != null ? event.Maximum_Capacity__c : 0) - regCount;
                        if (event.Maximum_Capacity__c <= 0) {
                            event.Maximum_Capacity__c = 0;
                            event.Status__c = 'Sold Out';
                        }
                        eventsToUpdate.add(event);
                    }
                }
                if (!eventsToUpdate.isEmpty()) {
                    update eventsToUpdate;
                }
            } 
        }
    }
}