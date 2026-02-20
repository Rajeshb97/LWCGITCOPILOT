/**
* @File Name : FICCaseWrapper.cls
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

public with sharing class FICCaseWrapper {
@AuraEnabled
    public List<String> dropdownOptions;
    @AuraEnabled
    public List<CaseWrapper> wrappedCases;
    public FICCaseWrapper(List<CaseWrapper> wrappedCases, List<String> dropdownOptions) {
        this.dropdownOptions = dropdownOptions;
        this.wrappedCases = wrappedCases;
    }
}