trigger DeleteTasksOnContactDelete on Contact (after delete) {
     set<Id> contactIds = new set<Id>();
    for(contact c: trigger.old){
        contactIds.add(c.Id);
    }
    List<Task> tasksToDelete= [select id from task where whoId in: contactIds];
      if (!tasksToDelete.isEmpty()) {
        delete tasksToDelete;
    }
}