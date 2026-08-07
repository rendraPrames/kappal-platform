package id.kappal.heritage.member;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MemberRepository extends JpaRepository<Member, UUID> {
    Optional<Member> findBySlugAndPublicProfileTrue(String slug);
    long countByGenerationIdAndPublicProfileTrue(UUID generationId);

    @Query("""
        select m from Member m
        join fetch m.generation
        where m.publicProfile = true
        order by m.forestSequence asc
        """)
    List<Member> findAllPublic();

    @Query("""
        select m from Member m
        join fetch m.generation g
        where m.publicProfile = true
          and (lower(m.fullName) like lower(concat('%', :q, '%'))
               or lower(concat(m.forestPrefix, ' ', cast(m.forestSequence as string), ' ', m.generationCode)) like lower(concat('%', :q, '%')))
        order by m.forestSequence asc
        """)
    List<Member> searchPublic(@Param("q") String q);

    @Query("""
        select m from Member m
        join fetch m.generation g
        where m.publicProfile = true
          and g.slug = :generation
        order by m.forestSequence asc
        """)
    List<Member> findPublicByGenerationSlug(@Param("generation") String generation);

    @Query("""
        select m from Member m
        join fetch m.generation g
        where m.publicProfile = true
          and (lower(m.fullName) like lower(concat('%', :q, '%'))
               or lower(concat(m.forestPrefix, ' ', cast(m.forestSequence as string), ' ', m.generationCode)) like lower(concat('%', :q, '%')))
          and g.slug = :generation
        order by m.forestSequence asc
        """)
    List<Member> searchPublicByGeneration(@Param("q") String q, @Param("generation") String generation);

    @Query("""
        select m from Member m
        where m.publicProfile = true and m.generation.id = :generationId
        order by m.forestSequence asc
        """)
    List<Member> findPublicByGenerationId(@Param("generationId") UUID generationId);
}
