package id.kappal.heritage.memory;

import java.time.LocalDate;
import java.util.UUID;

public record MemorySummaryResponse(
        UUID id, String title, String slug, String excerpt, LocalDate eventDate,
        String location, String coverImageUrl, String generationName, String generationSlug) {}
