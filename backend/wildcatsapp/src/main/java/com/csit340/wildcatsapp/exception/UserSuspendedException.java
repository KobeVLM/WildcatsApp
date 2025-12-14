package com.csit340.wildcatsapp.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.FORBIDDEN)
public class UserSuspendedException extends RuntimeException {
    
    public UserSuspendedException(String reason) {
        super("Account suspended: " + (reason != null ? reason : "Contact admin for details"));
    }
    
    public UserSuspendedException() {
        super("Account suspended. Contact admin for details.");
    }
}
