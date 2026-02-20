trigger ContactTriggerFOrJwtImp on Contact (after insert) {
    If(Trigger.isAfter && Trigger.isInsert){
         for (Contact con : Trigger.New) {
        CallOrgBService.createContactInOrgB(con.Id);
    }
    }
}