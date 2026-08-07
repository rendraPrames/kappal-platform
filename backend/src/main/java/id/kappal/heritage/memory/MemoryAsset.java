package id.kappal.heritage.memory;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "memory_assets")
public class MemoryAsset {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "memory_id")
    private Memory memory;
    @Enumerated(EnumType.STRING)
    @Column(name = "asset_type")
    private AssetType assetType;
    @Column(name = "asset_url")
    private String assetUrl;
    private String caption;
    @Column(name = "sort_order")
    private Integer sortOrder;

    protected MemoryAsset() {}

    public UUID getId() { return id; }
    public AssetType getAssetType() { return assetType; }
    public String getAssetUrl() { return assetUrl; }
    public String getCaption() { return caption; }
    public Integer getSortOrder() { return sortOrder; }
}
