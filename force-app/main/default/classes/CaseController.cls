/**
* @File Name : CaseController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : July 9, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 9, 2025 |   | Initial Version
**/

public with sharing class CaseController {
	 @AuraEnabled(cacheable='true')
    public static FICCaseWrapper getDropDownOptions(String SBU, Integer pageSize) {
        List<String> optionList = caseProcessor.getOptionList(CaseCustomMetadata.getDropDownOption(SBU));
        return CaseController.getWrapCases(SBU, optionList.get(0), 0, pageSize);
    }

    @AuraEnabled(cacheable='true')
    public static FICCaseWrapper getWrapCases(String SBU, String selectedOption, Integer offsetValue, Integer pageSize) {
        Entity_Tab_setting__mdt customData = CaseCustomMetadata.getQueuesForSelectedOption(selectedOption, SBU);
        List<String> queueList = customData.Queues__c.split(',');
        List<String> tabList = customData.Tabs__c.split(',');
        return new FICCaseWrapper(
            caseProcessor.getWrapCasesWithQueue(queueList, tabList, pageSize,  UserInfo.getUserId()),
            caseProcessor.getOptionList(CaseCustomMetadata.getDropDownOption(SBU))
        );
    }

    @AuraEnabled(cacheable='true')
   public static caseWrapper getWrapCasesForSelectedQueue(String queueName, String tabName, Integer offsetValue, Integer pageSize) {
        return caseProcessor.getCasesForSelectedQueue(queueName, tabName, offsetValue, pageSize, UserInfo.getUserId());
    }

    @AuraEnabled
    public static void updateMyCases(String caseId) {
        caseUtility.updateMyCaseOwner(caseId);
    }

    @AuraEnabled
    public static List<Case> findCases(String searchKeyWord) {
        if (Case.SObjectType.getDescribe().isAccessible()) {
            return new casesSelector().selectCasesBySearchKeyWord(searchKeyWord);
        } else {
            return null;
        }
    }
}