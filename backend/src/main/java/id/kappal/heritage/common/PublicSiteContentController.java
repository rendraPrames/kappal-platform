package id.kappal.heritage.common;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
public class PublicSiteContentController {
    private final JdbcTemplate jdbc;

    public PublicSiteContentController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @GetMapping("/content")
    public Map<String, String> content() {
        Map<String, String> result = new LinkedHashMap<>();
        jdbc.query("select content_key, content_value from site_content order by content_key", rs -> {
            result.put(rs.getString("content_key"), rs.getString("content_value"));
        });
        return result;
    }
}
