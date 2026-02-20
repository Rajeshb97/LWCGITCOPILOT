public class ApexclassHandler {
    public static void updateRatingAccUpdate(List<Account>accList, map<id,Account> oldMap){
        for(Account acc:accList){
             If((oldMap != null && acc.Industry =='Media') || (acc.Industry !=oldMap.get(acc.id).Industry && acc.Industry =='Media')){
                acc.Rating = 'Hot';
            }
        }
    }
}