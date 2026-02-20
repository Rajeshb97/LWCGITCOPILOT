public with sharing class OpportunityController {
	@AuraEnabled(cacheable=true)
	public static List<Opportunity> getOpenopportunities(){
		return[select Id, Name, StageName From Opportunity Where IsClosed = False Limit 10];
	}
}