package id.kappal.heritage.member;

import id.kappal.heritage.generation.Generation;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "members")
public class Member {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "generation_id")
    private Generation generation;
    @Column(name = "full_name")
    private String fullName;
    private String slug;
    @Column(name = "forest_prefix")
    private String forestPrefix;
    @Column(name = "forest_sequence")
    private String forestSequence;
    @Column(name = "generation_code")
    private String generationCode;
    @Enumerated(EnumType.STRING)
    @Column(name = "generation_position")
    private GenerationPosition generationPosition;
    @Enumerated(EnumType.STRING)
    @Column(name = "membership_status")
    private MembershipStatus membershipStatus;
    private String bio;
    @Column(name = "profile_image_url")
    private String profileImageUrl;
    private String city;
    private String profession;
    @Column(name = "is_public")
    private boolean publicProfile;
    @Column(name = "joined_at")
    private LocalDate joinedAt;

    protected Member() {}

    public UUID getId() { return id; }
    public Generation getGeneration() { return generation; }
    public String getFullName() { return fullName; }
    public String getSlug() { return slug; }
    public String getForestPrefix() { return forestPrefix; }
    public String getForestSequence() { return forestSequence; }
    public String getGenerationCode() { return generationCode; }
    public GenerationPosition getGenerationPosition() { return generationPosition; }
    public MembershipStatus getMembershipStatus() { return membershipStatus; }
    public String getBio() { return bio; }
    public String getProfileImageUrl() { return profileImageUrl; }
    public String getCity() { return city; }
    public String getProfession() { return profession; }
    public boolean isPublicProfile() { return publicProfile; }
    public LocalDate getJoinedAt() { return joinedAt; }
    public String getForestNumber() {
        return String.join(" ", forestPrefix == null ? "K" : forestPrefix,
                forestSequence == null ? "" : forestSequence,
                generationCode == null ? "" : generationCode).trim().replaceAll("\\s+", " ");
    }
}
