trigger AccountTrigger on Account (before delete) {
   set<Id> accountIds= new set<Id>();
    for(Account acc: trigger.old){
         accountIds.add(acc.Id);
    }
    map<Id, decimal>oppcountMap =new  map<Id, decimal>();
    for(AggregateResult ar: [SELECT AccountId, COUNT(Id) cnt 
        FROM Opportunity 
        WHERE AccountId IN :accountIds AND StageName != 'Closed Won' 
        GROUP BY AccountId])
    {
       oppcountMap.put((Id)ar.get('AccountId'), (decimal)ar.get('count'));           
    }
    for(Account acc: trigger.old)
    {
        if(oppcountMap.containskey(acc.Id) && oppcountMap.get(acc.Id) > 5){
            acc.addError('Cannot delete Account with more than 5 open Opportunities.');
        }
    }

}