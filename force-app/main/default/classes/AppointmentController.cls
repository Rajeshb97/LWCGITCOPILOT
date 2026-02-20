public with sharing class AppointmentController {
    
    @AuraEnabled(cacheable=true)
    public static List<Appointment__c> getAppointments() {
       
             return [SELECT Id, Subject__c, Check_In_Time__c,
                   Doctor__r.Name, Patient__r.Name, Doctor__c, Patient__c
            FROM Appointment__c];
        
    }

    @AuraEnabled(cacheable=true)
    public static List<Doctor__c> getDoctors() {
        return [SELECT Id, Name, Department__c FROM Doctor__c];
    }

    @AuraEnabled(cacheable=true)
    public static List<String> getDepartments() {
        Set<String> depts = new Set<String>();
        for (Doctor__c doc : [SELECT Department__c FROM Doctor__c WHERE Department__c != null]) {
            depts.add(doc.Department__c);
        }
        return new List<String>(depts);
    }

    @AuraEnabled
    public static void updateAppointment(Appointment__c appt) {
        update appt;
    }
@AuraEnabled
public static Appointment__c createAppointment(Appointment__c appt) {
     insert appt;
    return [SELECT Id, Subject__c, Check_In_Time__c, Doctor__c, Doctor__r.Department__c
            FROM Appointment__c
            WHERE Id = :appt.Id];
}
}