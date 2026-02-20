trigger AccountTriggerhandler on Account (before insert, before Update) {
    switch on trigger.OperationType{
        when Before_insert{
            //ApexclassHandler.updateRatingAccInsert(trigger.new);
        }
         when Before_update{
            ApexclassHandler.updateRatingAccUpdate(trigger.new, trigger.oldmap);
        }
    }
}