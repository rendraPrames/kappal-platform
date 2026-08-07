package id.kappal.heritage.generation;

import id.kappal.heritage.member.MemberSummaryResponse;
import java.util.List;
import java.util.UUID;

public record GenerationDetailResponse(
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
        List<MemberSummaryResponse> members) {}
