package id.kappal.heritage.generation;

import java.util.UUID;

public record GenerationSummaryResponse(
        UUID id, String name, String code, String slug, Integer year, String meaning,
        String description, String emblemUrl, String coverImageUrl, long memberCount) {}
