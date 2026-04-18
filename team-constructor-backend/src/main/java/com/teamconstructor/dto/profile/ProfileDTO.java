package com.teamconstructor.dto.profile;

import com.teamconstructor.domain.common.*;
import lombok.Builder;
import lombok.Data;
import java.util.UUID;

@Data
@Builder
public class ProfileDTO {
    private UUID id;
    private String name;
    private Integer discDominance;
    private Integer discInfluence;
    private Integer discSteadiness;
    private Integer discConscientiousness;
    private DISCType discPrimaryType;
    private BelbinRole primaryBelbinRole;
    private BelbinRole secondaryBelbinRole;
    private MotivationType motivationType;
    private Integer autonomyScore;
    private Integer achievementScore;
    private Integer affiliationScore;
    private Integer recognitionScore;
    private Generation generation;
    private Integer birthYear;
}
