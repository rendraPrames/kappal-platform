package id.kappal.heritage.admin;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class AdminAuthInterceptor implements HandlerInterceptor {
	public static final String COOKIE = "KAPPAL_ADMIN_SESSION";
	private final AdminAuthService authService;

	public AdminAuthInterceptor(AdminAuthService authService) {
		this.authService = authService;
	}

	@Override
	public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
		if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
			return true;
		}

		String token = null;
		if (request.getCookies() != null) {
			for (var cookie : request.getCookies()) {
				if (COOKIE.equals(cookie.getName())) {
					token = cookie.getValue();
					break;
				}
			}
		}
		if (authService.valid(token)) {
			return true;
		}
		response.setStatus(HttpStatus.UNAUTHORIZED.value());
		response.setContentType("application/json");
		try {
			response.getWriter().write("{\"message\":\"Unauthorized\"}");
		} catch (Exception ignored) {
		}
		return false;
	}
}
