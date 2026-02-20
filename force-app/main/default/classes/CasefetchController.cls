/**
* @File Name : CasefetchController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : August 13, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | August 13, 2025 |   | Initial Version
**/

public class CasefetchController {
	
	@AuraEnabled(cacheable=true)
    public static List<Case> getCases() {
        return [SELECT Id, CaseNumber, Subject, Status FROM Case LIMIT 10];
    }
	
    @AuraEnabled
    public static void updateCases(List<Case> casesToUpdate) {
        update casesToUpdate;
    }

    @AuraEnabled
    public static void deleteCase(Id caseId) {
        delete [SELECT Id FROM Case WHERE Id = :caseId LIMIT 1];
    }
}