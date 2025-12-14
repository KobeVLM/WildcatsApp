package com.csit340.wildcatsapp.util;

public class Constants {
    
    public static final String[] CATEGORIES = {
        "Electronics",
        "Books",
        "Clothing",
        "Accessories",
        "IDs & Cards",
        "Keys",
        "Other"
    };
    
    public static final String[] LOCATIONS = {
        "Main Campus - Building A",
        "Main Campus - Building B",
        "Main Campus - Building C",
        "Main Campus - Library",
        "Main Campus - Cafeteria",
        "Main Campus - Gymnasium",
        "Main Campus - Chapel",
        "Main Campus - Parking Area",
        "NTC Campus"
    };
    
    public static final String[] ALLOWED_FILE_TYPES = {
        "image/jpeg",
        "image/png",
        "image/jpg"
    };
    
    public static final long MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    
    // JWT Constants
    public static final String JWT_HEADER = "Authorization";
    public static final String JWT_PREFIX = "Bearer ";
    
    private Constants() {
        // Prevent instantiation
    }
}
