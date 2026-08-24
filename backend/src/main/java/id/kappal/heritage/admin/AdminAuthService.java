package id.kappal.heritage.admin;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;
import java.util.UUID;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {
    private final String username;
    private final String password;
    private final byte[] secret;

    public AdminAuthService(
            @Value("${kappal.admin.username:admin}") String username,
            @Value("${kappal.admin.password:}") String password,
            @Value("${kappal.admin.secret:}") String secret) {
        this.username = username;
        this.password = password;
        this.secret = (secret == null ? "" : secret).getBytes(StandardCharsets.UTF_8);
    }

    public String login(String suppliedUsername, String suppliedPassword) {
        if (password.isBlank() || secret.length < 32) {
            throw new IllegalStateException("KAPPAL admin credentials are not configured securely.");
        }
        if (!constantTimeEquals(username, suppliedUsername) || !constantTimeEquals(password, suppliedPassword)) {
            return null;
        }
        long expires = System.currentTimeMillis() / 1000L + 8 * 60 * 60;
        String payload = username + "." + expires + "." + UUID.randomUUID();
        return Base64.getUrlEncoder().withoutPadding().encodeToString(payload.getBytes(StandardCharsets.UTF_8)) + "." + sign(payload);
    }

    public boolean valid(String token) {
        try {
            if (token == null || token.isBlank() || secret.length < 32) return false;
            int dot = token.lastIndexOf('.');
            if (dot < 0) return false;
            String encoded = token.substring(0, dot);
            String signature = token.substring(dot + 1);
            String payload = new String(Base64.getUrlDecoder().decode(encoded), StandardCharsets.UTF_8);
            String[] parts = payload.split("\\.", -1);
            if (parts.length != 3 || !constantTimeEquals(parts[0], username)) return false;
            long expires = Long.parseLong(parts[1]);
            return expires > System.currentTimeMillis() / 1000L && constantTimeEquals(sign(payload), signature);
        } catch (Exception ignored) {
            return false;
        }
    }

    private String sign(String payload) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret, "HmacSHA256"));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(mac.doFinal(payload.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    private boolean constantTimeEquals(String a, String b) {
        if (a == null || b == null) return false;
        return MessageDigest.isEqual(a.getBytes(StandardCharsets.UTF_8), b.getBytes(StandardCharsets.UTF_8));
    }
}
