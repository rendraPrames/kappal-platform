package id.kappal.heritage.generation;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GenerationRepository extends JpaRepository<Generation, UUID> {
    Optional<Generation> findBySlug(String slug);
    List<Generation> findAllByOrderByGenerationNumberAscYearAscNameAsc();
}
