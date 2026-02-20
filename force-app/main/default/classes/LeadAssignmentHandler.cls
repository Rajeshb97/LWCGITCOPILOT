public class LeadAssignmentHandler {
public static void assignLeads(List<Lead> newLeads) {
        // 1. Get active users (sorted by a specific field like Index__c)
        List<Lead_Assignment_Setting__c> users = getActiveUsers();
        if(users.isEmpty()) return;
        // 2. Get the LAST used index from the first record (temporary storage)
        Integer lastIndex = users[0].Last_Assigned_Index__c != null 
                          ? (Integer)users[0].Last_Assigned_Index__c 
                          : -1;
        // 3. Assign leads with rotation
       for(Lead ld : newLeads) {
    lastIndex = Math.mod(lastIndex + 1, users.size()); // Correct Apex modulo
    ld.OwnerId = users[lastIndex].UserId__c;
}     
        // 4. Save the LAST index back to the custom setting
        users[0].Last_Assigned_Index__c = lastIndex;
        update users[0];
    }
    private static List<Lead_Assignment_Setting__c> getActiveUsers() {
        List<Lead_Assignment_Setting__c> activeUsers = new List<Lead_Assignment_Setting__c>();
        for(Lead_Assignment_Setting__c s : Lead_Assignment_Setting__c.getAll().values()) {
            if(s.Active__c && s.UserId__c != null) {
                activeUsers.add(s);
            }
        }
        activeUsers.sort(); // Ensure they're sorted by your preferred field
        return activeUsers;
    }
    public static void notifyLeadOwners(List<Lead> leads) {
        List<Messaging.SingleEmailMessage> emails = new List<Messaging.SingleEmailMessage>();

        // Collect only leads with an OwnerId
    Set<Id> ownerIds = new Set<Id>();
       
    for (Lead ld : leads) {
        if (ld.OwnerId != null) {
            ownerIds.add(ld.OwnerId);
        }
    }
         system.debug('ownerId :' + ownerIds);

    // Query owners
    Map<Id, User> ownerMap = new Map<Id, User>(
        [SELECT Id, Email, Name FROM User WHERE Id IN :ownerIds]
    );
       system.debug('Leads details:' + leads);
    // Prepare emails
    for (Lead ld : leads) {
        if (ld.OwnerId != null && ownerMap.containsKey(ld.OwnerId)) {
            User owner = ownerMap.get(ld.OwnerId);
            system.debug('Owner details :'+ owner);
            if (String.isNotBlank(owner.Email)) {
                Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
                mail.setToAddresses(new String[]{owner.Email});
                mail.setSubject('🚀 New Lead Assigned to You');
                mail.setPlainTextBody(
                    'Hello ' + owner.Name + ',\n\n' +
                    'A new lead has been assigned to you.\n\n' +
                    'Lead Name: ' + ld.Name + '\n' +
                    'Email: ' + ld.Email + '\n' +
                    'Mobile: ' + ld.MobilePhone + '\n' +
                    'Thanks,\nRudhra CoWorks System'
                );
                emails.add(mail);
            }
        }
    }
    if (!emails.isEmpty()) {
        Messaging.sendEmail(emails);
    }
    }
}