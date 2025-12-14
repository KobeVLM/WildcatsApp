package com.csit340.wildcatsapp.util;

public class EmailValidator {
    
    private static final String CIT_DOMAIN = "@cit.edu";
    private static final String CITU_DOMAIN = "@citu.edu.ph";
    
    public static boolean isValidCitEmail(String email) {
        if (email == null || email.isEmpty()) {
            return false;
        }
        
        String lowercaseEmail = email.toLowerCase();
        return lowercaseEmail.endsWith(CIT_DOMAIN) || lowercaseEmail.endsWith(CITU_DOMAIN);
    }
}
