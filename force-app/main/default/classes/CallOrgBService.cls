public class CallOrgBService {
      @future(callout=true)
    public static void createContactInOrgB(Id contactId) {
    Contact con = [SELECT FirstName, LastName, Email FROM Contact WHERE Id = :contactId LIMIT 1];
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint('callout:RequestCalloutUsingJWT/services/data/v60.0/sobjects/Contact');
        request.setMethod('POST');
        request.setHeader('Content-Type', 'application/json');
        Map<String, Object> body = new Map<String, Object>{
            'FirstName' => con.FirstName,
            'LastName'  => con.LastName,
            'Email'     => con.Email
        };
        request.setBody(JSON.serialize(body));
        HttpResponse response = http.send(request);
        System.debug('Status: ' + response.getStatus());
        System.debug('Response: ' + response.getBody());
    }
}