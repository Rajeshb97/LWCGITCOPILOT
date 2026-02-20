trigger OpportunityLineItemCreation on OpportunityLineItem (after insert) {
    switch on Trigger.operationType{
        when after_insert{
          OpportunityLIneItemCreationCLS.oppItemCreation(trigger.new);
        }
    }
}