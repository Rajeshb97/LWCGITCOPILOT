/**
* @File Name : LoginController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : May 7, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | May 7, 2025 |   | Initial Version
**/

public class LoginController {
	 @AuraEnabled
    public static String checkLogin(String username, String password) {
        // Example hardcoded check - in real case use Custom Metadata or Encrypted data
        if (username == 'demo' && password == '1234') {
            return 'SUCCESS';
        } else {
            return 'FAILURE';
        }
    }
}