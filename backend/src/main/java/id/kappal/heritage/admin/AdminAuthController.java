package id.kappal.heritage.admin;

import java.time.Duration;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/api/admin/auth")
public class AdminAuthController {
	private final AdminAuthService service;
	private final boolean cookieSecure;
	private final String cookieSameSite;

	public AdminAuthController(AdminAuthService service,
			@Value("${kappal.admin.cookie-secure:false}") boolean cookieSecure,
			@Value("${kappal.admin.cookie-same-site:Lax}") String cookieSameSite) {
		this.service = service;
		this.cookieSecure = cookieSecure;
		this.cookieSameSite = cookieSameSite;
	}

	public record LoginRequest(String username, String password) {
	}

	@PostMapping("/login")
	public Map<String, Object> login(@RequestBody LoginRequest request, HttpServletResponse response) {

		String token;
		try {
			token = service.login(request.username(), request.password());
		} catch (IllegalStateException ex) {
			throw new AdminApiException(HttpStatus.INTERNAL_SERVER_ERROR, ex.getMessage());
		}

		if (token == null) {
			throw new AdminApiException(HttpStatus.UNAUTHORIZED, "Username atau password salah.");
		}

		addSessionCookie(response, token, Duration.ofHours(8));
		return Map.of("authenticated", true);
	}

	@PostMapping("/logout")
	public Map<String, Object> logout(HttpServletResponse response) {
		addSessionCookie(response, "", Duration.ZERO);
		return Map.of("authenticated", false);
	}

	@GetMapping("/me")
	public Map<String, Object> me(HttpServletRequest request) {
		String token = getSessionToken(request);

		if (!service.valid(token)) {
			throw new AdminApiException(HttpStatus.UNAUTHORIZED, "Unauthorized");
		}

		return Map.of("authenticated", true);
	}

	private String getSessionToken(HttpServletRequest request) {
		Cookie[] cookies = request.getCookies();

		if (cookies == null) {
			return null;
		}

		for (Cookie cookie : cookies) {
			if (AdminAuthInterceptor.COOKIE.equals(cookie.getName())) {
				return cookie.getValue();
			}
		}

		return null;
	}

	private void addSessionCookie(HttpServletResponse response, String token, Duration maxAge) {

		ResponseCookie cookie = ResponseCookie.from(AdminAuthInterceptor.COOKIE, token).httpOnly(true)
				.secure(cookieSecure).sameSite(cookieSameSite).path("/").maxAge(maxAge).build();

		response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
	}
}