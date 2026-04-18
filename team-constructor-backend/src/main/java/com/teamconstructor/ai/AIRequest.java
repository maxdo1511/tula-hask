package com.teamconstructor.ai;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AIRequest {
    private String systemPrompt;
    private String userPrompt;
    private Double temperature;
    private Integer maxTokens;
    private ResponseFormat responseFormat;
}
