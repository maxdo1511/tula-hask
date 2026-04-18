package com.teamconstructor.ai;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AIResponse {
    private String content;
    private String model;
    private Integer tokensUsed;
    private Long latencyMs;
}
