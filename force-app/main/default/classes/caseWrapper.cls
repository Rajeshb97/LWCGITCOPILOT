/**
* @File Name : caseWrapper .cls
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

public with sharing class caseWrapper  {
	@AuraEnabled
    public String queueName;
    @AuraEnabled
    public String tabName;
    @AuraEnabled
    public Integer totalCases;
    @AuraEnabled
    public List<case> cases;

    public CaseWrapper(String queueName, String tabName, List<case> queueCases, Integer totalCases) {
        this.queueName = queueName;
        this.tabName = tabName;
        this.totalCases = totalCases;
        this.cases = queueCases;
    }

    public CaseWrapper(String queueName, String tabName, List<case> queueCases) {
        this.cases = queueCases;
    }

}