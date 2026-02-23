public class CopilotApexClass {
   @AuraEnabled(cacheable=true)
    public static List<case> getCases() {
        return [SELECT Id, Subject, Status, Priority FROM Case];
    }
    
    @AuraEnabled
    public static void updateCases(String caseId, String newStatus) {
        Case c = new Case(Id = caseId, Status = newStatus);
        update c;
    }
    
    @AuraEnabled
    public static void deleteCases(String caseId) {
        delete [SELECT Id FROM Case WHERE Id = :caseId];
    }
    /**
 * Accepts opportunity id and returns opportunity from the query
 * with all required fields.
 */
    @AuraEnabled(cacheable=true)
    public static Opportunity getOpportunityById(Id oppId) {
        return [SELECT Id, Name, StageName, CloseDate FROM Opportunity WHERE Id = :oppId LIMIT 1];
    }
    public Map<String, Integer> mergeMaps(Map<string, Integer> map1,map<String, Integer> map2){
        Map<string, Integer> mergedMaps = new Map<string, Integer>();
        mergedMaps.putAll(map1);
        mergedMaps.putAll(map2);
        return mergedMaps;
    }
}