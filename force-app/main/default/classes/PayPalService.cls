public class PayPalService {
    public class PayPalRequest {
        public String intent = 'CAPTURE'; // Fixed from 'CAFTUBE' to standard PayPal intent
        public ApplicationContext application_context;
        public List<PurchaseUnit> purchase_units; // Fixed from 'purchase_miles'
    }
        public class ApplicationContext {
            public String return_url;
            public String cancel_url;
        }
        public class PurchaseUnit{ // Fixed spelling from 'PurchasUnit'
            public string amount;
            //public string currency;
        }
    
    public class PayPalResponse {
        public String id;
        public String status;
    }
    
    @AuraEnabled(cacheable=false)
    public static PayPalResponse createPayPalOrder(Decimal amount) {
        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:PayPal_Named_Cred/orders');
        req.setMethod('POST');
        req.setHeader('Content-Type', 'application/json');
        
        String body = '{"intent":"CAPTURE","purchase_units":[{"amount":{"currency_code":"USD","value":"' + amount + '"}}]}';
        req.setBody(body);
        Http http = new Http();
        HttpResponse res = http.send(req);
        
        if (res.getStatusCode() == 201) {
            Map<String, Object> responseMap = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());
            PayPalResponse resp = new PayPalResponse();
            resp.id = (String) responseMap.get('id');
            resp.status = (String) responseMap.get('status');
            insert new PayPal_Transaction__c(
                Transaction_ID__c = resp.id,
                Status__c = resp.status,
                Amount__c = amount
            );
            return resp;
        } else {
            throw new AuraHandledException('PayPal API call failed: ' + res.getBody());
        }
    }
}