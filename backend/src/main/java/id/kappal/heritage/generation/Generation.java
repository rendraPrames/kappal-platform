package id.kappal.heritage.generation;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "generations")
public class Generation {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    private String name;
    private String code;
    private String slug;
    private Integer year;
    private String meaning;
    private String description;
    @Column(name = "emblem_url")
    private String emblemUrl;
    @Column(name = "cover_image_url")
    private String coverImageUrl;
    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;
    @Column(name = "updated_at", insertable = false, updatable = false)
    private Instant updatedAt;

    protected Generation() {}

    public UUID getId() { return id; }
    public String getName() { return name; }
    public String getCode() { return code; }
    public String getSlug() { return slug; }
    public Integer getYear() { return year; }
    public String getMeaning() { return meaning; }
    public String getDescription() { return description; }
    public String getEmblemUrl() { return emblemUrl; }
    public String getCoverImageUrl() { return coverImageUrl; }
}
