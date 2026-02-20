public class OpportunityHandler {
    /*public static void accountRelOppStatusChange(list<opportunity> OppList){
        set<Id> accIds= new set<Id>();
        for(opportunity opp:OppList){
            if(opp.AccountId != null){
                accIds.add(opp.AccountId);
            }
        }
        
        map<Id, integer> accountOppCountmap= new map<Id, Integer>();
        system.debug('accountOppCountmap :' + accountOppCountmap);
        for(AggregateResult ar: [select AccountId, count(Id) total from opportunity where AccountId IN: accIds 
                                 group by AccountId]){
            accountOppCountmap.put((id) ar.get('AccountId'), (integer) ar.get('total'));
                                     system.debug('accountOppCountmap :'+accountOppCountmap.put((id) ar.get('AccountId'), (integer) ar.get('total')));
        }
        List<opportunity> updateOpp= new List<opportunity>();
        for(Id acId:accountOppCountmap.keyset()){
            if(accountOppCountmap.get(acId)>5){
                system.debug('accountOppCountmap.get(acId)>5 :'+ accountOppCountmap.get(acId));
                List<opportunity> relatedopps=[select id, stageName from opportunity where AccountId =: acId];
                for(opportunity opp:relatedopps){
                    if(opp.StageName != 'closed Lost'){
                        opp.StageName = 'closed Lost';
                        updateOpp.add(opp);
                    }
                }
            }
        }
        if(!updateOpp.isEmpty()){
            update updateOpp;
        }
    }
    public static void updateAccountOnWonOpps(List<opportunity> newList, map<Id, opportunity> oldList){
        set<id> accountIds= new set<Id>();
        for(opportunity opp: newList){
            if(opp.StageName =='closed won' && oldList.get(opp.Id).StageName != 'closed won'){
                if(opp.AccountId != null){
                    accountIds.add(opp.AccountId);
                }
            }
        }
         Map<Id, Date> latestWonDateMap = new Map<Id, Date>();

            for (AggregateResult ar : [
                SELECT AccountId, MAX(CloseDate) maxDate 
                FROM Opportunity 
                WHERE StageName = 'Closed Won' AND AccountId IN :accountIds
                GROUP BY AccountId
            ]) {  latestWonDateMap.put((Id)ar.get('AccountId'), (date)ar.get('CloseDate'));
               }
        List<account> accountToUpdate = new List<account>();
        for(Id accId:latestWonDateMap.keyset()){
            accountToUpdate.add(new Account (Id=accId));
        }
        
            update accountToUpdate;
    }*/
}