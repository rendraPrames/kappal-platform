package id.kappal.heritage.common;

import id.kappal.heritage.founder.FounderResponse;
import id.kappal.heritage.generation.*;
import id.kappal.heritage.member.*;
import id.kappal.heritage.memory.*;
import id.kappal.heritage.stats.PublicStatsResponse;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
public class PublicHeritageController {
    private final PublicHeritageService service;

    public PublicHeritageController(PublicHeritageService service) {
        this.service = service;
    }

    @GetMapping("/stats")
    public PublicStatsResponse stats() { return service.stats(); }

    @GetMapping("/generations")
    public List<GenerationSummaryResponse> generations() { return service.generations(); }

    @GetMapping("/generations/{slug}")
    public GenerationDetailResponse generation(@PathVariable String slug) { return service.generation(slug); }

    @GetMapping("/founders")
    public List<FounderResponse> founders() { return service.founders(); }

    @GetMapping("/members")
    public List<MemberSummaryResponse> members(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String generation) {
        return service.members(q, generation);
    }

    @GetMapping("/members/{slug}")
    public MemberDetailResponse member(@PathVariable String slug) { return service.member(slug); }

    @GetMapping("/memories")
    public List<MemorySummaryResponse> memories(
            @RequestParam(required = false) String generation,
            @RequestParam(required = false) Integer year) {
        return service.memories(generation, year);
    }

    @GetMapping("/memories/{slug}")
    public MemoryDetailResponse memory(@PathVariable String slug) { return service.memory(slug); }
}
