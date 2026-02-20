public class UsingRestGlobalWarming {
    public static void globalWarming(){
        String endpoint= 'callout:GlobalWarmingSite/api/methane-api';
        Http http= new Http();
        HttpRequest req= new HttpRequest();
        req.SetEndpoint(endpoint);
        req.setMethod('GET');
        req.setHeader('Content-Type', 'application/json;charset=UTF-8');
        try {
            HttpResponse response = http.send(req);
            if (response.getStatusCode() == 200) { 
                System.debug('Global Warming Data: ' + response.getBody());
            } else {
                System.debug('Failed: Status - ' + response.getStatus());
            }
        } catch (Exception ex) {
            System.debug('Error during API call: ' + ex.getMessage());
        }
    }
}