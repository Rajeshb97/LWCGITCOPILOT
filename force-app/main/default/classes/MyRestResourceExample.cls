@RestResource(urlmapping='/Account/*')
global class MyRestResourceExample {
    @HttpPost
    global static String doPost(String name,String phone, String website){
        Account account= new Account();
        account.Name=name;
        account.Phone=phone;
        account.Website=website;
        insert account;
        return account.Id;
    }                              
}