package com.teamconstructor.domain.profile;

import com.teamconstructor.domain.common.*;
import com.teamconstructor.domain.user.User;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(length = 200)
    private String name;

    // DISC Profile
    @Column(name = "disc_dominance")
    private Integer discDominance;

    @Column(name = "disc_influence")
    private Integer discInfluence;

    @Column(name = "disc_steadiness")
    private Integer discSteadiness;

    @Column(name = "disc_conscientiousness")
    private Integer discConscientiousness;

    @Enumerated(EnumType.STRING)
    @Column(name = "disc_primary_type", length = 10)
    private DISCType discPrimaryType;

    // Belbin
    @Enumerated(EnumType.STRING)
    @Column(name = "primary_belbin_role", length = 50)
    private BelbinRole primaryBelbinRole;

    @Enumerated(EnumType.STRING)
    @Column(name = "secondary_belbin_role", length = 50)
    private BelbinRole secondaryBelbinRole;

    // Motivation
    @Enumerated(EnumType.STRING)
    @Column(name = "motivation_type", length = 50)
    private MotivationType motivationType;

    @Column(name = "autonomy_score")
    private Integer autonomyScore;

    @Column(name = "achievement_score")
    private Integer achievementScore;

    @Column(name = "affiliation_score")
    private Integer affiliationScore;

    @Column(name = "recognition_score")
    private Integer recognitionScore;

    // Generation
    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private Generation generation;

    @Column(name = "birth_year")
    private Integer birthYear;

    @Column(name = "assessment_date")
    private LocalDateTime assessmentDate;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
}
