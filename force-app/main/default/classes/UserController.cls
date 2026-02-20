/**
* @File Name : UserController.cls
* @Description :
* @Author :
* @Last Modified By :
* @Last Modified On : April 24, 2025
* @Modification Log :
*==============================================================================
* Ver | Date | Author | Modification
*==============================================================================
* 1.0 | April 24, 2025 |   | Initial Version
**/

public class UserController {
	 @AuraEnabled
    public static void createUser(String fullName, 
        String email, 
        String mobile,
        String street, 
        String city, 
        String state, 
        String country, 
        String postalCode,
        String dob
    ) {
        try {
            // Split full name into first/last
            String name = fullName.contains(' ') ? fullName.substringBefore(' ') : fullName;
            System.debug('msg :' + name);
            
            // Create Person Account (ensure you have Person Accounts enabled in your org)
            Account personAccount = new Account(
                Name = name,
                Phone = mobile,
                BillingStreet = street,
                BillingCity = city,
                BillingState = state,
                BillingCountry = country,
                BillingPostalCode = postalCode
            );
            insert personAccount;

            System.debug('personAccount :' + personAccount);
            
            // Get the auto-created Contact
            Contact personContact = [
                SELECT Id, Birthdate FROM Contact 
                WHERE AccountId = :personAccount.Id 
                LIMIT 1
            ];

            System.debug('personContact :' + personContact);
            Profile communityProfile = [
                SELECT Id FROM Profile 
                WHERE Name = 'Customer Community User' 
                LIMIT 1
            ];
            User communityUser = new User(
                LastName = Name,
                Email = email,
                Username = email,
                Alias = Name.left(3),
                CommunityNickname = (Name).left(40),
                TimeZoneSidKey = 'America/Los_Angeles',
                LocaleSidKey = 'en_US',
                EmailEncodingKey = 'UTF-8',
                ProfileId = communityProfile.Id,
                LanguageLocaleKey = 'en_US',
                ContactId = personContact.Id
            );
            
            System.debug('CommunityUser :' + communityUser);
            
            // Insert user with system mode to avoid mixed DML errors
            System.runAs(new User(Id = UserInfo.getUserId())) {
                insert communityUser;
                setPassword(communityUser.Id, generateRandomPassword());
                sendWelcomeEmail(communityUser.Id);
            }
            
        } catch (Exception e) {
            throw new AuraHandledException('Registration failed: ' + e.getMessage());
        }
    }

    private static String generateRandomPassword() {
        Blob blobKey = Crypto.generateAesKey(128);
        String key = EncodingUtil.convertToHex(blobKey);
        return key.substring(0, 12) + 'A1a!'; // Ensure password meets complexity requirements
    }
    
    private static void setPassword(Id userId, String password) {
        System.setPassword(userId, password);
    }
    
    private static void sendWelcomeEmail(Id userId) {
        try {
            EmailTemplate template = [SELECT Id FROM EmailTemplate 
                                    WHERE DeveloperName = 'Community_Welcome_Email'
                                    LIMIT 1];
            
            Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
            mail.setTemplateId(template.Id);
            mail.setTargetObjectId(userId);
            mail.setSaveAsActivity(false);
            mail.setUseSignature(false);
            Messaging.sendEmail(new List<Messaging.SingleEmailMessage>{mail});
        } catch(Exception e) {
            System.debug('Error sending welcome email: ' + e.getMessage());
        }
    }
}





















/*String firstName, String lastName, String email, String mobile,
        String street, String city, String state, String country, String zip, Date dob
    ) {
        // 1. Create a Contact (required for Community User)
        Contact con = new Contact(
            FirstName = firstName,
            LastName = lastName,
            Email = email,
            Phone = mobile,
            MailingStreet = street,
            MailingCity = city,
            MailingState = state,
            MailingCountry = country,
            MailingPostalCode = zip,
            Birthdate = dob
        );
        insert con;

        // 2. Create a Community User
        Profile p = [SELECT Id FROM Profile WHERE Name = 'Customer Community User'];
        User u = new User(
            FirstName = firstName,
            LastName = lastName,
            Email = email,
            Username = email,
            ContactId = con.Id,
            Alias = firstName.substring(0,1) + lastName.substring(0,3),
            CommunityNickname = firstName + lastName,
            TimeZoneSidKey = 'America/New_York',
            LocaleSidKey = 'en_US',
            EmailEncodingKey = 'UTF-8',
            ProfileId = p.Id,
            LanguageLocaleKey = 'en_US'
        );
        insert u;
    }*/

    /*String lastName, String email, String phone,
        String street, String city, String state, String country, String postalCode,
        Date birthDate, String accountName
    ) {
        try {
            // Find or create Account
            Account personAccount = findOrCreatePersonAccount(accountName, email);
            
            // Create Contact (for person accounts, this happens automatically)
            Contact con = createContact(personAccount.Id,  lastName, email, phone, 
                                      street, city, state, country, postalCode, birthDate);
            
            // Create Community User
            User communityUser = createCommunityUser(con, email, lastName);
            
           // return communityUser;
        } catch (Exception e) {
            throw new AuraHandledException('Registration failed: ' + e.getMessage());
        }
    }
    
    private static Account findOrCreatePersonAccount(String accountName, String email) {
        // Check if Account already exists for this email
        List<Account> existingAccounts = [
            SELECT Id FROM Account 
            WHERE PersonEmail = :email 
            AND IsPersonAccount = true 
            LIMIT 1
        ];
        
        if (!existingAccounts.isEmpty()) {
            return existingAccounts[0];
        }
        
        // Create new Person Account
        Account personAccount = new Account(
            LastName = accountName.contains(' ') ? accountName.substringAfter(' ') : accountName,
            PersonEmail = email,
            RecordTypeId = Schema.SObjectType.Account.getRecordTypeInfosByDeveloperName()
                .get('PersonAccount').getRecordTypeId()
        );
        
        insert personAccount;
        return personAccount;
    }
    
    private static Contact createContact(
        Id accountId, String lastName, String email, String phone,
        String street, String city, String state, String country, String postalCode, Date birthDate
    ) {
        Contact con = new Contact(
            AccountId = accountId,
            LastName = lastName,
            Email = email,
            Phone = phone,
            MailingStreet = street,
            MailingCity = city,
            MailingState = state,
            MailingCountry = country,
            MailingPostalCode = postalCode,
            Birthdate = birthDate
        );
        
        upsert con;
        return con;
    }
    
    private static User createCommunityUser(Contact con, String email, String firstName, String lastName) {
        // Get the community profile
        Profile communityProfile = [
            SELECT Id FROM Profile 
            WHERE Name = 'Customer Community User' 
            LIMIT 1
        ];
        // Generate a unique username
        String username = email + '.community';
        User communityUser = new User(
            LastName = lastName,
            Email = email,
            Username = username,
            Alias = firstName.substring(0,1) + lastName.substring(0,3),
            CommunityNickname = (firstName + lastName).left(40),
            TimeZoneSidKey = UserInfo.getTimeZone().toString(),
            LocaleSidKey = UserInfo.getLocale(),
            EmailEncodingKey = 'UTF-8',
            ProfileId = communityProfile.Id,
            LanguageLocaleKey = UserInfo.getLocale(),
            ContactId = con.Id
        );
        // Generate a random password
        String password = generateRandomPassword();
        // Insert user with system mode to avoid mixed DML errors
        System.runAs(new User(Id = UserInfo.getUserId())) {
            insert communityUser; 
            // Set password (requires without sharing)
            setPasswordWithoutSharing(communityUser.Id, password);
        }
        return communityUser;
    }
    private without sharing class PasswordSetter {
        public void setPassword(Id userId, String password) {
            System.setPassword(userId, password);
        }
    }
    
    private static void setPasswordWithoutSharing(Id userId, String password) {
        PasswordSetter setter = new PasswordSetter();
        setter.setPassword(userId, password);
    }  */