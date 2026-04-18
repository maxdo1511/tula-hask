package com.teamconstructor.ai.client;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.teamconstructor.ai.*;
import com.teamconstructor.config.AIProperties;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Duration;
import java.util.List;
import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class OpenAIClient implements AIClient {

    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    private final AIProperties aiProperties;

    @Override
    public AIResponse generateCompletion(AIRequest request) {
        long startTime = System.currentTimeMillis();

        try {
            Map<String, Object> requestBody = Map.of(
                "model", aiProperties.getOpenai().getModel(),
                "messages", List.of(
                    Map.of("role", "system", "content", request.getSystemPrompt()),
                    Map.of("role", "user", "content", request.getUserPrompt())
                ),
                "temperature", request.getTemperature() != null ? request.getTemperature() : 0.7,
                "max_tokens", request.getMaxTokens() != null ? request.getMaxTokens() : 2000
            );

            String response = webClient.post()
                .uri(aiProperties.getOpenai().getBaseUrl() + "/chat/completions")
                .header("Authorization", "Bearer " + aiProperties.getOpenai().getApiKey())
                .header("Content-Type", "application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block(Duration.ofMillis(30000));

            JsonNode jsonResponse = objectMapper.readTree(response);
            String content = jsonResponse.path("choices").path(0).path("message").path("content").asText();
            int tokensUsed = jsonResponse.path("usage").path("total_tokens").asInt();

            return AIResponse.builder()
                .content(content)
                .model(aiProperties.getOpenai().getModel())
                .tokensUsed(tokensUsed)
                .latencyMs(System.currentTimeMillis() - startTime)
                .build();

        } catch (Exception e) {
            log.error("Error calling OpenAI API", e);
            throw new RuntimeException("Failed to call OpenAI API: " + e.getMessage(), e);
        }
    }

    @Override
    public boolean isAvailable() {
        return aiProperties.getOpenai().getApiKey() != null && !aiProperties.getOpenai().getApiKey().isEmpty();
    }

    @Override
    public String getProviderName() {
        return "OpenAI";
    }
}
