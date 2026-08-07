package id.kappal.heritage.member;

import java.util.UUID;

public record MemberSummaryResponse(
        UUID id,
        String fullName,
        String slug,
        String forestNumber,
        String generationName,
        String generationSlug,
        GenerationPosition position,
        MembershipStatus status,
        String profileImageUrl) {}
