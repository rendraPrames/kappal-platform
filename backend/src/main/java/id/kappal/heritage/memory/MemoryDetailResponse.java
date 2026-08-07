package id.kappal.heritage.memory;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public record MemoryDetailResponse(
        UUID id, String title, String slug, String excerpt, String story, LocalDate eventDate,
        String location, String coverImageUrl, String generationName, String generationSlug,
        List<MemoryAssetResponse> assets) {}
