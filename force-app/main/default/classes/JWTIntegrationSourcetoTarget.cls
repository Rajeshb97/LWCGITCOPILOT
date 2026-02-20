public class JWTIntegrationSourcetoTarget {
    public static void jWTSourceToTarget(){
        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:RequestCalloutUsingJWT/services/data/v60.0/sobjects/Account');
        req.setMethod('POST');
        Http http = new Http();
        HttpResponse res = http.send(req);
        
        System.debug('Status Code: ' + res.getStatus());
        System.debug('Response: ' + res.getBody());
    }
}