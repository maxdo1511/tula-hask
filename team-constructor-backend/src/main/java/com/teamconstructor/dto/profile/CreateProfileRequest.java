package com.teamconstructor.dto.profile;

import com.teamconstructor.domain.common.*;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class CreateProfileRequest {
    @NotBlank
    private String name;

    @Min(0) @Max(100)
    private Integer discDominance;

    @Min(0) @Max(100)
    private Integer discInfluence;

    @Min(0) @Max(100)
    private Integer discSteadiness;

    @Min(0) @Max(100)
    private Integer discConscientiousness;

    private DISCType discPrimaryType;
    private BelbinRole primaryBelbinRole;
    private BelbinRole secondaryBelbinRole;
    private MotivationType motivationType;

    @Min(0) @Max(100)
    private Integer autonomyScore;

    @Min(0) @Max(100)
    private Integer achievementScore;

    @Min(0) @Max(100)
    private Integer affiliationScore;

    @Min(0) @Max(100)
    private Integer recognitionScore;

    private Generation generation;
    private Integer birthYear;
}
