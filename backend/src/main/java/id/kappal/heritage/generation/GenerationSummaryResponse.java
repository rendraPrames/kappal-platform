package id.kappal.heritage.generation;

import java.util.UUID;

public record GenerationSummaryResponse(
        UUID id,
        Integer number,
        String name,
        String code,
        String slug,
        Integer year,
        String meaning,
        String description,
        String korumName,
        String wakorumName,
        String emblemUrl,
        String coverImageUrl,
        long memberCount) {}
