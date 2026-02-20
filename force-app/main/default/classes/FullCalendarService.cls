/**
* @File Name : FullCalendarService .cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : July 2, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 2, 2025 |   | Initial Version
**/

public with sharing class FullCalendarService {
    @AuraEnabled(cacheable=true)
    public static List<Event> getEvents(Date startDate, Date endDate) {
        return [SELECT Id, Subject, StartDateTime FROM Event
		WHERE StartDateTime >= :startDate AND StartDateTime <= :endDate];
	}
	@AuraEnabled
    public static void updateEvent(Id eventId, Datetime newDateTime) {
        Event ev = [SELECT Id, StartDateTime FROM Event WHERE Id = :eventId LIMIT 1];
        ev.StartDateTime = newDateTime;
        update ev;
    }
	 @AuraEnabled
    public static Id createEvent(String ownerId, String subject, String location, Datetime startDate, Datetime endDate) {
        Event ev = new Event(
            OwnerId = ownerId,
            Subject = subject,
            Location = location,
            StartDateTime = startDate,
            EndDateTime = endDate
        );
        insert ev;
        return ev.Id;
    }
}