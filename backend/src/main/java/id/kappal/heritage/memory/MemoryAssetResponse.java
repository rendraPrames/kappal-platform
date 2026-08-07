package id.kappal.heritage.memory;

import java.util.UUID;

public record MemoryAssetResponse(UUID id, AssetType type, String url, String caption, Integer sortOrder) {}
