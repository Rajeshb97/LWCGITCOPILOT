trigger TieredPricingandSmartOrderAutomation on Opportunity (before insert, after Update) {
      List<Order> ordersToCreate = new List<Order>();
    List<OrderItem> orderItemsToCreate = new List<OrderItem>();
    
     Map<Id,opportunity> closedOpps= new Map<Id, opportunity>();
    for(opportunity opp: trigger.new){
        opportunity old= trigger.oldMap.get(opp.Id);
        If(opp.StageName == 'closed Won' && old.StageName != 'closed Won'){
            closedOpps.put(opp.Id, opp);
        }
    }
    system.debug('closedOpps:' + closedOpps);
    //if(!closedOpps.isEmpty()) return;
     // Fetch OLIs
    List<opportunitylineitem> oLI= [SELECT Id, OpportunityId, Quantity, UnitPrice, PricebookEntryId, PricebookEntry.Product2Id 
                                    FROM OpportunityLineItem  where opportunityId IN:closedOpps.keyset()];
     system.debug('opportunitylineitem :' + oLI);
     // Fetch Product data
     set<Id> productIds = new set<Id>();
    for(opportunityLineItem oli: oLI){
        productIds.add(oli.PricebookEntry.product2Id);
    }
     system.debug('productIds :' + productIds);
   
     Map<Id, Product2> products = new Map<Id, Product2>(
        [SELECT Id, Name, Inventory__c, Reorder_Level__c, Max_Discount__c
         FROM Product2 WHERE Id IN :productIds]
    );
   
    system.debug('Products222 :' + products);
    system.debug('closedOpps.values :' + closedOpps.values());
    for (Opportunity opp : closedOpps.values()) {
        Order ord = new Order(
            AccountId = opp.AccountId,
            OpportunityId = opp.Id,
            Status = 'Draft',
            EffectiveDate = Date.today(),
            Pricebook2Id = opp.Pricebook2Id
        );
        ordersToCreate.add(ord);
    }

    insert ordersToCreate;

    Map<Id, Order> oppToOrderMap = new Map<Id, Order>();
    for (Order o : ordersToCreate) {
        oppToOrderMap.put(o.OpportunityId, o);
    }

    for (OpportunityLineItem oli : oLI) {
        Product2 prod = products.get(oli.PricebookEntry.Product2Id);
        Opportunity opp = closedOpps.get(oli.OpportunityId);
        Order ord = oppToOrderMap.get(opp.Id);

        // Apply tiered discount
        Decimal discount = 0;
        if (opp.Tier__c == 'Gold' && oli.Quantity > 100) {
            discount = 0.25;
        } else if (opp.Tier__c == 'Silver' && oli.Quantity > 100) {
            discount = 0.15;
        }

        // Enforce Max Discount
        if (discount > prod.Max_Discount__c) {
            // Business rule: block order creation
            // You can also log this or flag for approval
            continue;
        }

        // Check if PricebookEntry exists
        PricebookEntry pbe;
        try {
            pbe = [SELECT Id, UnitPrice FROM PricebookEntry
                   WHERE Pricebook2Id = :ord.Pricebook2Id AND Product2Id = :prod.Id AND IsActive = true
                   LIMIT 1];
        } catch (Exception e) {
            // Skip item if no pricebook entry
            continue;
        }

        Decimal finalPrice = pbe.UnitPrice * (1 - discount);

        OrderItem oi = new OrderItem(
            OrderId = ord.Id,
            Quantity = oli.Quantity,
            UnitPrice = finalPrice,
            PricebookEntryId = pbe.Id
        );
        orderItemsToCreate.add(oi);

        // Inventory check
        if (prod.Inventory__c < prod.Reorder_Level__c) {
            prod.Restock_Flag__c = true;
        }
    }

    insert orderItemsToCreate;

    update products.values();
    
}