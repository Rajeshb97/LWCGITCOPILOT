trigger LeadAssignmentTrigger on Lead (before insert,after insert) {
    switch on trigger.operationtype{
        when Before_Insert{
           LeadAssignmentHandler.assignLeads(Trigger.new);
        }
        when After_Insert{
             LeadAssignmentHandler.notifyLeadOwners(trigger.new);
        }
    }
}