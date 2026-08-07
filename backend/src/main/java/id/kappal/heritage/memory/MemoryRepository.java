package id.kappal.heritage.memory;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MemoryRepository extends JpaRepository<Memory, UUID> {
    @Query("""
        select distinct m from Memory m
        left join fetch m.generation
        where m.published = true
          and m.visibility = id.kappal.heritage.memory.MemoryVisibility.PUBLIC
        order by m.eventDate desc nulls last, m.title asc
        """)
    List<Memory> findAllPublic();

    @Query("""
        select distinct m from Memory m
        join fetch m.generation g
        where m.published = true
          and m.visibility = id.kappal.heritage.memory.MemoryVisibility.PUBLIC
          and g.slug = :generation
        order by m.eventDate desc nulls last, m.title asc
        """)
    List<Memory> findPublicByGenerationSlug(@Param("generation") String generation);

    @Query("""
        select distinct m from Memory m
        left join fetch m.generation
        where m.published = true
          and m.visibility = id.kappal.heritage.memory.MemoryVisibility.PUBLIC
          and year(m.eventDate) = :year
        order by m.eventDate desc nulls last, m.title asc
        """)
    List<Memory> findPublicByYear(@Param("year") Integer year);

    @Query("""
        select distinct m from Memory m
        join fetch m.generation g
        where m.published = true
          and m.visibility = id.kappal.heritage.memory.MemoryVisibility.PUBLIC
          and g.slug = :generation
          and year(m.eventDate) = :year
        order by m.eventDate desc nulls last, m.title asc
        """)
    List<Memory> searchPublic(@Param("generation") String generation, @Param("year") Integer year);

    @Query("""
        select distinct m from Memory m
        left join fetch m.generation
        left join fetch m.assets
        where m.slug = :slug and m.published = true
          and m.visibility = id.kappal.heritage.memory.MemoryVisibility.PUBLIC
        """)
    Optional<Memory> findPublicDetail(@Param("slug") String slug);

    long countByPublishedTrueAndVisibility(MemoryVisibility visibility);
}
