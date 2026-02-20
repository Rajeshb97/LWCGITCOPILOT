/**
* @File Name : caseUtility .cls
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

public with sharing class caseUtility  {
	public static void updateMyCaseOwner(String Id) {
        if (Schema.sObjectType.Case.fields.OwnerId.isUpdateable()) {
            Case myCase = new Case();
            myCase.Id = Id;
            myCase.OwnerId = UserInfo.getUserId();
            CaseUtility.updateCase(myCase);
        }
    }

    public static void updateCase(Case updateCase) {
        Database.update(updateCase, false);
    }

}