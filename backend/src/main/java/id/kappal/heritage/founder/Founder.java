package id.kappal.heritage.founder;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "organization_founders")
public class Founder {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "full_name")
    private String fullName;

    private String nickname;

    @Column(name = "role_label")
    private String roleLabel;

    @Column(name = "group_name")
    private String groupName;

    @Column(name = "sort_order")
    private Integer sortOrder;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Instant updatedAt;

    protected Founder() {}

    public UUID getId() { return id; }
    public String getFullName() { return fullName; }
    public String getNickname() { return nickname; }
    public String getRoleLabel() { return roleLabel; }
    public String getGroupName() { return groupName; }
    public Integer getSortOrder() { return sortOrder; }
}
