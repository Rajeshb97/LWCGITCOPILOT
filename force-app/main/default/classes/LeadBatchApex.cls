public class LeadBatchApex implements Database.Batchable<SObject>
{   //start
    public Database.QueryLocator start(Database.BatchableContext bc)
    {
        String query = 'SELECT Id, Name, Status FROM Lead WHERE CreatedDate = TODAY AND Status = \'Open - Not Contacted\'';
        return Database.getQueryLocator(query);
    }
    //execute
    public void execute(Database.BatchableContext bc, List<Lead> scope)
    {
        for(Lead rec : scope)
        {
            rec.status = 'Closed - Lost';
        }
         Database.update(scope, false);
    }
    //finish
    public void finish(Database.BatchableContext bc)
    {
        List<AsyncApexJob> lst= [SELECT Id, Status, JobItemsProcessed,
                                 TotalJobItems, NumberOfErrors from AsyncApexJob
                                 WHERE Id=:bc.getJobId()];
        system.debug(lst);
    }
}