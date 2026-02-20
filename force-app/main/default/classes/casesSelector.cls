/**
* @File Name : casesSelector .cls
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

public with sharing class casesSelector  {
	public List<Case> selectCasesByQueueNameWithOffset(String queue, Integer offsetValue, Integer pageSize) {
        return [
            SELECT
                Owner_Queue_Name__c,
                CaseNumber,
                CreatedDate,
                Status,
                Account.Name,
                Priority,
                Origin,
                LastModifiedBy.Name
            FROM
                Case
            WHERE Owner_Queue_Name__c =: queue
            ORDER BY
                CreatedDate
            LIMIT :pageSize
            OFFSET :offsetValue
        ];
    }

    public List<AggregateResult> getTotalQueueCases(List<String> queueList) {
        return [
            SELECT
                Count(ID)totalCases,
                Owner.Name
            FROM
                Case
            Group By Owner.Name
        ];
    }

    public List<AggregateResult> getTotalCasesByUserId(Id userID) {
        return [
            SELECT
                Count(ID)totalCases,
                Owner.Name
            FROM
                Case
            WHERE
                OwnerId =:userID
            Group By Owner.Name
        ];
    }

  /**
     * @description
     *
   * @param userId (string): userId
     * @param offsetValue (Integer): offsetValue
     * @return Return Case: Return description
     */
  public List<Case> getCasesByUserId(Id userId, Integer offsetValue, Integer pageSize) {
        return [
            SELECT
                Owner_Queue_Name__c,
                CaseNumber,
                Subject,
                Status,
                Priority,
                Origin,
                CreatedDate
            FROM
                Case
            WHERE
                OwnerId =: userId
            ORDER BY
                CreatedDate
            LIMIT :pageSize
            OFFSET :offsetValue
        ];
    }

    public List<Case> selectCasesBySearchKeyWord(String searchKeyWord) {
        searchKeyWord = '%' + searchKeyWord +'%';
        return [
            SELECT
                Owner_Queue_Name__c,
                CaseNumber,
                CreatedDate,
                Status,
                Account.Name,
                Priority,
                Origin,
                LastModifiedBy.Name
            FROM
                Case
            WHERE
                CaseNumber Like :searchKeyWord
            OR
                Status Like :searchKeyWord
            Limit 10
        ];
    }
}