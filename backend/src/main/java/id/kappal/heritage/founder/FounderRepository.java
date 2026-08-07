package id.kappal.heritage.founder;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FounderRepository extends JpaRepository<Founder, UUID> {
    List<Founder> findAllByOrderBySortOrderAsc();
}
