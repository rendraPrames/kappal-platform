package id.kappal.heritage.common;

import id.kappal.heritage.generation.*;
import id.kappal.heritage.member.*;
import id.kappal.heritage.memory.*;
import id.kappal.heritage.stats.PublicStatsResponse;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PublicHeritageService {
    private final GenerationRepository generationRepository;
    private final MemberRepository memberRepository;
    private final MemoryRepository memoryRepository;

    public PublicHeritageService(GenerationRepository generationRepository, MemberRepository memberRepository, MemoryRepository memoryRepository) {
        this.generationRepository = generationRepository;
        this.memberRepository = memberRepository;
        this.memoryRepository = memoryRepository;
    }

    public PublicStatsResponse stats() {
        return new PublicStatsResponse(
                generationRepository.count(),
                memberRepository.count(),
                memoryRepository.countByPublishedTrueAndVisibility(MemoryVisibility.PUBLIC));
    }

    public List<GenerationSummaryResponse> generations() {
        return generationRepository.findAllByOrderByYearAscNameAsc().stream().map(this::toGenerationSummary).toList();
    }

    public GenerationDetailResponse generation(String slug) {
        var generation = generationRepository.findBySlug(slug)
                .orElseThrow(() -> new NotFoundException("Angkatan tidak ditemukan."));
        var members = memberRepository.findPublicByGenerationId(generation.getId()).stream().map(this::toMemberSummary).toList();
        return new GenerationDetailResponse(
                generation.getId(), generation.getName(), generation.getCode(), generation.getSlug(), generation.getYear(),
                generation.getMeaning(), generation.getDescription(), generation.getEmblemUrl(), generation.getCoverImageUrl(), members);
    }

    public List<MemberSummaryResponse> members(String q, String generation) {
        String normalizedQuery = normalize(q);
        String normalizedGeneration = normalize(generation);

        List<Member> members;
        if (normalizedQuery == null && normalizedGeneration == null) {
            members = memberRepository.findAllPublic();
        } else if (normalizedQuery != null && normalizedGeneration == null) {
            members = memberRepository.searchPublic(normalizedQuery);
        } else if (normalizedQuery == null) {
            members = memberRepository.findPublicByGenerationSlug(normalizedGeneration);
        } else {
            members = memberRepository.searchPublicByGeneration(normalizedQuery, normalizedGeneration);
        }

        return members.stream().map(this::toMemberSummary).toList();
    }

    public MemberDetailResponse member(String slug) {
        var member = memberRepository.findBySlugAndPublicProfileTrue(slug)
                .orElseThrow(() -> new NotFoundException("Anggota tidak ditemukan."));
        return new MemberDetailResponse(
                member.getId(), member.getFullName(), member.getSlug(), member.getForestNumber(),
                member.getGeneration().getId(), member.getGeneration().getName(), member.getGeneration().getSlug(),
                member.getGenerationPosition(), member.getMembershipStatus(), member.getBio(), member.getProfileImageUrl(),
                member.getCity(), member.getProfession(), member.getJoinedAt());
    }

    public List<MemorySummaryResponse> memories(String generation, Integer year) {
        String normalizedGeneration = normalize(generation);

        List<Memory> memories;
        if (normalizedGeneration == null && year == null) {
            memories = memoryRepository.findAllPublic();
        } else if (normalizedGeneration != null && year == null) {
            memories = memoryRepository.findPublicByGenerationSlug(normalizedGeneration);
        } else if (normalizedGeneration == null) {
            memories = memoryRepository.findPublicByYear(year);
        } else {
            memories = memoryRepository.searchPublic(normalizedGeneration, year);
        }

        return memories.stream().map(this::toMemorySummary).toList();
    }

    public MemoryDetailResponse memory(String slug) {
        var memory = memoryRepository.findPublicDetail(slug)
                .orElseThrow(() -> new NotFoundException("Kenangan tidak ditemukan."));
        var generation = memory.getGeneration();
        return new MemoryDetailResponse(
                memory.getId(), memory.getTitle(), memory.getSlug(), memory.getExcerpt(), memory.getStory(), memory.getEventDate(),
                memory.getLocation(), memory.getCoverImageUrl(), generation == null ? null : generation.getName(),
                generation == null ? null : generation.getSlug(),
                memory.getAssets().stream().map(a -> new MemoryAssetResponse(a.getId(), a.getAssetType(), a.getAssetUrl(), a.getCaption(), a.getSortOrder())).toList());
    }

    private GenerationSummaryResponse toGenerationSummary(Generation g) {
        return new GenerationSummaryResponse(
                g.getId(), g.getName(), g.getCode(), g.getSlug(), g.getYear(), g.getMeaning(), g.getDescription(),
                g.getEmblemUrl(), g.getCoverImageUrl(), memberRepository.countByGenerationIdAndPublicProfileTrue(g.getId()));
    }

    private MemberSummaryResponse toMemberSummary(Member m) {
        return new MemberSummaryResponse(m.getId(), m.getFullName(), m.getSlug(), m.getForestNumber(),
                m.getGenerationPosition(), m.getMembershipStatus(), m.getProfileImageUrl());
    }

    private MemorySummaryResponse toMemorySummary(Memory m) {
        var g = m.getGeneration();
        return new MemorySummaryResponse(m.getId(), m.getTitle(), m.getSlug(), m.getExcerpt(), m.getEventDate(), m.getLocation(),
                m.getCoverImageUrl(), g == null ? null : g.getName(), g == null ? null : g.getSlug());
    }

    private String normalize(String value) {
        if (value == null || value.isBlank()) return null;
        return value.trim();
    }
}
