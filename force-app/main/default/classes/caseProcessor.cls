/**
* @File Name : caseProcessor .cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : July 9, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | July 9, 2025 |   | Initial Version
**/

public with sharing class caseProcessor  {
	public static List<caseWrapper> getWrapCasesWithQueue(
        List<String> queueList,
        List<String> tabList,
        Integer pageSize,
        ID userId) {
        List<caseWrapper> processedCases = new List<caseWrapper>();
        if (Case.SObjectType.getDescribe().isAccessible()) {
            if (queueList.get(0) != 'My Cases') {
                processedCases =caseProcessor.getWrappedQueueCases(queueList, tabList, pageSize);
            } else {
                processedCases.add(caseProcessor.getMyCases(userId, pageSize));
            }
        }
        return processedCases;
    }

    public static List<caseWrapper> getWrappedQueueCases(List<String> queueList, List<String> tabList, Integer pageSize) {
        List<caseWrapper> processedCases = new List<caseWrapper>();
        List<AggregateResult> totalCasesWithQueue = new casesSelector().getTotalQueueCases(queueList);
        Map<String, Integer> queueWithTotalCases = caseProcessor.getTotalCasesWithQueue(totalCasesWithQueue);
        if (queueList.size() != 0) {
            for (Integer i=0; i< queueList.size(); i++) {
                processedCases.add(
                    new caseWrapper(
                        queueList.get(i),
                        tabList.get(i),
                        new CasesSelector().selectCasesByQueueNameWithOffset(queueList.get(i), 0, pageSize),
                        queueWithTotalCases.containsKey(queueList.get(i)) ? queueWithTotalCases.get(queueList.get(i)) : 0
                    )
                );
            }
        }
        return processedCases;
    }

    public static caseWrapper getMyCases(String userID, Integer pageSize) {
        Integer size = (new casesSelector().getTotalCasesByUserId(userId)).size() == 0 ? 0
            : Integer.valueOf((new casesSelector().getTotalCasesByUserId(userId))[0].get('totalCases'));
         return new caseWrapper(
            'My Cases',
            'My Cases',
            new casesSelector().getCasesByUserId(userId, 0, pageSize),
            size
        );
    }

    public static caseWrapper getCasesForSelectedQueue(String queueName, String tabName, Integer offsetValue, Integer pageSize, Id userId) {
        casesSelector selector = new casesSelector();
        return new caseWrapper(
            queueName,
            tabName,
            queueName == 'My Cases'
                ? selector.getCasesByUserId(userId, offsetValue, pageSize)
                : selector.selectCasesByQueueNameWithOffset(queueName, offsetValue, pageSize)
        );
    }

    public static List<String> getOptionList(List<Entity_Tab_setting__mdt> options) {
        List<String> optionList = new List<String>();
        for (Integer i=0; i < options.size(); i++) {
            optionList.add(options.get(i).Drop_Down_Option__c);
        }
        return optionList;
    }

    public static Map<String, Integer> getTotalCasesWithQueue(List<AggregateResult> casesWithQueue) {
        Map<string, Integer> totalCasesWithQueue = new Map<String, Integer>();
        for (Integer i=0; i < casesWithQueue.size(); i++) {
            totalCasesWithQueue.put(String.valueOf(casesWithQueue[i].get('Name')), Integer.valueOf(casesWithQueue[i].get('totalCases')));
        }
        return totalCasesWithQueue;
    }
}