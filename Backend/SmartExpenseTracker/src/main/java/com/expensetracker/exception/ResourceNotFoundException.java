
package com.expensetracker.exception;
import com.expensetracker.exception.ResourceNotFoundException;
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
