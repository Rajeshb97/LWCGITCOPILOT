public class UpdateAccountTotalsQueueable implements Queueable, Database.AllowsCallouts{
 Set<Id> accountIds;

    public UpdateAccountTotalsQueueable(Set<Id> accIds) {
        this.accountIds = accIds;
    }
    public void execute(queueableContext context){
        if (accountIds == null || accountIds.isEmpty()) {
            return;
        }
        List<AggregateResult> accAgg = [
            SELECT AccountId, SUM(Amount) accTotal
            FROM Opportunity
            WHERE AccountId IN :accountIds
            GROUP BY AccountId
        ];
        List<Account> accToUpdate = new List<Account>();
        for (AggregateResult ar : accAgg) {
            accToUpdate.add(new Account(
                Id = (Id) ar.get('AccountId'),
                TotalOpportunityAmount__c = (Decimal) ar.get('accTotal')
            ));
        }
        if (!accToUpdate.isEmpty()) {
            update accToUpdate;
        }
    }
}