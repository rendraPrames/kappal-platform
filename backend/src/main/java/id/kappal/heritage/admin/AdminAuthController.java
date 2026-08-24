package id.kappal.heritage.admin;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/auth")
public class AdminAuthController {
    private final AdminAuthService service;

    public AdminAuthController(AdminAuthService service) { this.service = service; }

    public record LoginRequest(String username, String password) {}

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest request, HttpServletResponse response) {
        String token;
        try {
            token = service.login(request.username(), request.password());
        } catch (IllegalStateException ex) {
            throw new AdminApiException(HttpStatus.INTERNAL_SERVER_ERROR, ex.getMessage());
        }
        if (token == null) throw new AdminApiException(HttpStatus.UNAUTHORIZED, "Username atau password salah.");
        Cookie cookie = new Cookie(AdminAuthInterceptor.COOKIE, token);
        cookie.setHttpOnly(true);
        cookie.setSecure(false);
        cookie.setPath("/");
        cookie.setMaxAge(8 * 60 * 60);
        response.addCookie(cookie);
        return Map.of("authenticated", true);
    }

    @PostMapping("/logout")
    public Map<String, Object> logout(HttpServletResponse response) {
        Cookie cookie = new Cookie(AdminAuthInterceptor.COOKIE, "");
        cookie.setHttpOnly(true);
        cookie.setSecure(false);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        response.addCookie(cookie);
        return Map.of("authenticated", false);
    }

    @GetMapping("/me")
    public Map<String, Object> me() { return Map.of("authenticated", true); }
}
