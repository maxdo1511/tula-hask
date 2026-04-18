package com.teamconstructor.dto.recommendation;

import com.teamconstructor.domain.common.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RecommendationDTO {
    private UUID id;
    private UUID teamId;
    private RecommendationType type;
    private String title;
    private String description;
    private Priority priority;
    private BigDecimal confidenceScore;
    private RecommendationStatus status;
    private List<String> actionItems;
    private Map<String, Object> suggestedProfile;
}
