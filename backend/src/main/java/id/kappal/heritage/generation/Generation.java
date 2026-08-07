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

    @Column(name = "generation_number")
    private Integer generationNumber;

    private String name;
    private String code;
    private String slug;
    private Integer year;
    private String meaning;
    private String description;

    @Column(name = "korum_name")
    private String korumName;

    @Column(name = "wakorum_name")
    private String wakorumName;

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
    public Integer getGenerationNumber() { return generationNumber; }
    public String getName() { return name; }
    public String getCode() { return code; }
    public String getSlug() { return slug; }
    public Integer getYear() { return year; }
    public String getMeaning() { return meaning; }
    public String getDescription() { return description; }
    public String getKorumName() { return korumName; }
    public String getWakorumName() { return wakorumName; }
    public String getEmblemUrl() { return emblemUrl; }
    public String getCoverImageUrl() { return coverImageUrl; }
}
