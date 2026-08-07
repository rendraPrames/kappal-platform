package id.kappal.heritage.common;

import id.kappal.heritage.founder.*;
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
    private final FounderRepository founderRepository;

    public PublicHeritageService(
            GenerationRepository generationRepository,
            MemberRepository memberRepository,
            MemoryRepository memoryRepository,
            FounderRepository founderRepository) {
        this.generationRepository = generationRepository;
        this.memberRepository = memberRepository;
        this.memoryRepository = memoryRepository;
        this.founderRepository = founderRepository;
    }

    public PublicStatsResponse stats() {
        return new PublicStatsResponse(
                generationRepository.count(),
                memberRepository.count(),
                memoryRepository.countByPublishedTrueAndVisibility(MemoryVisibility.PUBLIC));
    }

    public List<GenerationSummaryResponse> generations() {
        return generationRepository.findAllByOrderByGenerationNumberAscYearAscNameAsc().stream()
                .map(this::toGenerationSummary)
                .toList();
    }

    public GenerationDetailResponse generation(String slug) {
        var generation = generationRepository.findBySlug(slug)
                .orElseThrow(() -> new NotFoundException("Angkatan tidak ditemukan."));
        var members = memberRepository.findPublicByGenerationId(generation.getId()).stream()
                .map(this::toMemberSummary)
                .toList();

        return new GenerationDetailResponse(
                generation.getId(),
                generation.getGenerationNumber(),
                generation.getName(),
                generation.getCode(),
                generation.getSlug(),
                generation.getYear(),
                generation.getMeaning(),
                generation.getDescription(),
                generation.getKorumName(),
                generation.getWakorumName(),
                generation.getEmblemUrl(),
                generation.getCoverImageUrl(),
                members);
    }

    public List<FounderResponse> founders() {
        return founderRepository.findAllByOrderBySortOrderAsc().stream()
                .map(founder -> new FounderResponse(
                        founder.getId(),
                        founder.getFullName(),
                        founder.getNickname(),
                        founder.getRoleLabel(),
                        founder.getGroupName()))
                .toList();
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

        return members.stream()
                .map(this::toMemberSummary)
                .toList();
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

        return memories.stream()
                .map(this::toMemorySummary)
                .toList();
    }

    public MemoryDetailResponse memory(String slug) {
        var memory = memoryRepository.findPublicDetail(slug)
                .orElseThrow(() -> new NotFoundException("Kenangan tidak ditemukan."));
        var generation = memory.getGeneration();
        return new MemoryDetailResponse(
                memory.getId(), memory.getTitle(), memory.getSlug(), memory.getExcerpt(), memory.getStory(), memory.getEventDate(),
                memory.getLocation(), memory.getCoverImageUrl(), generation == null ? null : generation.getName(),
                generation == null ? null : generation.getSlug(),
                memory.getAssets().stream()
                        .map(a -> new MemoryAssetResponse(a.getId(), a.getAssetType(), a.getAssetUrl(), a.getCaption(), a.getSortOrder()))
                        .toList());
    }

    private GenerationSummaryResponse toGenerationSummary(Generation generation) {
        return new GenerationSummaryResponse(
                generation.getId(),
                generation.getGenerationNumber(),
                generation.getName(),
                generation.getCode(),
                generation.getSlug(),
                generation.getYear(),
                generation.getMeaning(),
                generation.getDescription(),
                generation.getKorumName(),
                generation.getWakorumName(),
                generation.getEmblemUrl(),
                generation.getCoverImageUrl(),
                memberRepository.countByGenerationIdAndPublicProfileTrue(generation.getId()));
    }

    private MemberSummaryResponse toMemberSummary(Member member) {
        return new MemberSummaryResponse(
                member.getId(),
                member.getFullName(),
                member.getSlug(),
                member.getForestNumber(),
                member.getGeneration().getName(),
                member.getGeneration().getSlug(),
                member.getGenerationPosition(),
                member.getMembershipStatus(),
                member.getProfileImageUrl());
    }

    private MemorySummaryResponse toMemorySummary(Memory memory) {
        var generation = memory.getGeneration();
        return new MemorySummaryResponse(
                memory.getId(), memory.getTitle(), memory.getSlug(), memory.getExcerpt(), memory.getEventDate(), memory.getLocation(),
                memory.getCoverImageUrl(), generation == null ? null : generation.getName(),
                generation == null ? null : generation.getSlug());
    }

    private String normalize(String value) {
        if (value == null || value.isBlank()) return null;
        return value.trim();
    }
}
