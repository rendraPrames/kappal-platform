package id.kappal.heritage.member;

import java.time.LocalDate;
import java.util.UUID;

public record MemberDetailResponse(
        UUID id, String fullName, String slug, String forestNumber,
        UUID generationId, String generationName, String generationSlug,
        GenerationPosition position, MembershipStatus status, String bio,
        String profileImageUrl, String city, String profession, LocalDate joinedAt) {}
