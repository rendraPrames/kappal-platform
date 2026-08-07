package id.kappal.heritage.memory;

import id.kappal.heritage.generation.Generation;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "memories")
public class Memory {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "generation_id")
    private Generation generation;
    private String title;
    private String slug;
    private String excerpt;
    @Column(columnDefinition = "TEXT")
    private String story;
    @Column(name = "event_date")
    private LocalDate eventDate;
    private String location;
    @Column(name = "cover_image_url")
    private String coverImageUrl;
    @Enumerated(EnumType.STRING)
    private MemoryVisibility visibility;
    private boolean published;
    @OneToMany(mappedBy = "memory", fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    private List<MemoryAsset> assets = new ArrayList<>();

    protected Memory() {}

    public UUID getId() { return id; }
    public Generation getGeneration() { return generation; }
    public String getTitle() { return title; }
    public String getSlug() { return slug; }
    public String getExcerpt() { return excerpt; }
    public String getStory() { return story; }
    public LocalDate getEventDate() { return eventDate; }
    public String getLocation() { return location; }
    public String getCoverImageUrl() { return coverImageUrl; }
    public List<MemoryAsset> getAssets() { return assets; }
}
