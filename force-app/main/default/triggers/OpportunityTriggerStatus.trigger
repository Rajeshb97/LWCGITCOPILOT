trigger OpportunityTriggerStatus on Opportunity (after Insert, after update) {
    /*switch on Trigger.operationType{
        when after_Insert{
            OpportunityHandler.accountRelOppStatusChange(trigger.new);
        }
    }*/
    /*If(trigger.isafter &&(trigger.isinsert || trigger.isupdate)){
        OpportunityHandler.updateAccountOnWonOpps(Trigger.new, Trigger.oldMap);
    }*/
}