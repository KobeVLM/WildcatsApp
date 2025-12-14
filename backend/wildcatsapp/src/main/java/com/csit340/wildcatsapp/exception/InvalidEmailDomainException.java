package com.csit340.wildcatsapp.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class InvalidEmailDomainException extends RuntimeException {
    
    public InvalidEmailDomainException(String email) {
        super("Invalid email domain. Must use @cit.edu or @citu.edu.ph: " + email);
    }
    
    public InvalidEmailDomainException() {
        super("Invalid email domain. Only CIT-U email addresses are allowed (@cit.edu or @citu.edu.ph)");
    }
}
