/**
* @File Name : PatientController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : July 14, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 14, 2025 |   | Initial Version
**/

public with sharing class PatientController {
	 @AuraEnabled
    public static Id createPatientRecord(Patient__c patientData) {
        try {
            if (String.isBlank(patientData.Name) || String.isBlank(patientData.Phone_Number__c)) {
                throw new AuraHandledException('Name and Phone Number are required.');
            }
            insert patientData;
            return patientData.Id;
        } catch (DmlException e) {
            throw new AuraHandledException('Error inserting patient record: ' + e.getDmlMessage(0));
        } catch (Exception e) {
            throw new AuraHandledException('An unexpected error occurred: ' + e.getMessage());
        }
    }
}