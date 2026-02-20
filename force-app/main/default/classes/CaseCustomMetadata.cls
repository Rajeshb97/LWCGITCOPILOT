/**
* @File Name : CaseCustomMetadata.cls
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

public class CaseCustomMetadata {
	  // 🔹 Get list of dropdown metadata entries for a given SBU
    public static List<Entity_Tab_setting__mdt> getDropDownOption(String SBU) {
        return [
            SELECT DeveloperName, Drop_Down_Option__c, Queues__c, Tabs__c, SBU__c
            FROM Entity_Tab_setting__mdt
            WHERE SBU__c = :SBU
        ];
    }

    // 🔹 Get one specific metadata entry based on option and SBU
    public static Entity_Tab_setting__mdt getQueuesForSelectedOption(String selectedOption, String SBU) {
        List<Entity_Tab_setting__mdt> results = [
            SELECT DeveloperName, Drop_Down_Option__c, Queues__c, Tabs__c, SBU__c
            FROM Entity_Tab_setting__mdt
            WHERE Drop_Down_Option__c = :selectedOption
            AND SBU__c = :SBU
            LIMIT 1
        ];
        return (results.size() > 0) ? results[0] : null;
    }
}