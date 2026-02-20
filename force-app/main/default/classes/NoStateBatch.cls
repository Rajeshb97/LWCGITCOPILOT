public class NoStateBatch implements Database.Batchable<SObject>,database.stateful{
    public integer counter=0;
    public Database.queryLocator start(Database.BatchableContext bc){
        return Database.getqueryLocator('select Id from contact');
    }
    public void execute(Database.BatchableContext bc, list<contact> scope){
        counter += scope.size();
        system.debug('scope'+ scope);
    }
    public void finish(Database.BatchableContext bc){
        system.debug('Total records processed: ' + counter);
    }
}