public class OpportunityLIneItemCreationCLS {
    public static void oppItemCreation(List<OpportunityLineItem> oppItemlist){
        Set<Id> oppIds = new Set<Id>();
        for (OpportunityLineItem oli : oppItemList) {
            if (oli.OpportunityId != null) {
                oppIds.add(oli.OpportunityId);
            }
        }
        List<AggregateResult> arResult = [
            SELECT OpportunityId, SUM(TotalPrice) sumAmt
            FROM OpportunityLineItem
            WHERE OpportunityId IN :oppIds
            GROUP BY OpportunityId
        ];
        List<Opportunity> opportunityUpdate = new List<Opportunity>();
        for (AggregateResult ar : arResult) {
            opportunityUpdate.add(new Opportunity(
                Id = (Id) ar.get('OpportunityId'),
                OpportunityLineItem__c = (Decimal) ar.get('sumAmt') // Correct type cast
            ));
        }
        if (!opportunityUpdate.isEmpty()) {
            update opportunityUpdate;
        }
        Set<Id> accIds = new Set<Id>();
        for (Opportunity opp : opportunityUpdate) {
            if (opp.AccountId != null) {
                accIds.add(opp.AccountId);
            }
        }
        if (accIds.isEmpty()){
            System.enqueueJob(new UpdateAccountTotalsQueueable(accIds));
        }
        /*List<AggregateResult> ar1Result = [
            SELECT AccountId, SUM(Amount) totalAmount
            FROM Opportunity
            WHERE AccountId IN :accIds
            GROUP BY AccountId
        ];
        List<Account> accUpdate = new List<Account>();
        for (AggregateResult ar : ar1Result) {
            accUpdate.add(new Account(
                Id = (Id) ar.get('AccountId'),
                TotalOpportunityAmount__c = (Decimal) ar.get('totalAmount')
            ));
        }
        if (!accUpdate.isEmpty()) {
            update accUpdate;
        }*/
    }
}