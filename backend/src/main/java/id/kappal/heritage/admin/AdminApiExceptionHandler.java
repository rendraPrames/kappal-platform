package id.kappal.heritage.admin;

import java.util.Map;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.http.ResponseEntity;

@RestControllerAdvice
public class AdminApiExceptionHandler {
    @ExceptionHandler(AdminApiException.class)
    public ResponseEntity<Map<String, String>> admin(AdminApiException ex) {
        return ResponseEntity.status(ex.getStatus()).body(Map.of("message", ex.getMessage()));
    }
}
