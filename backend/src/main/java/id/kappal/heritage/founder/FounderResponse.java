package id.kappal.heritage.founder;

import java.util.UUID;

public record FounderResponse(
        UUID id,
        String fullName,
        String nickname,
        String role,
        String groupName) {}
