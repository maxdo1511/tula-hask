package com.teamconstructor.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.teamconstructor.ai.*;
import com.teamconstructor.ai.client.OpenAIClient;
import com.teamconstructor.domain.common.*;
import com.teamconstructor.domain.recommendation.Recommendation;
import com.teamconstructor.domain.team.*;
import com.teamconstructor.dto.recommendation.RecommendationDTO;
import com.teamconstructor.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class AIRecommendationService {

    private final OpenAIClient aiClient;
    private final ObjectMapper objectMapper;
    private final TeamRepository teamRepository;
    private final RecommendationRepository recommendationRepository;

    @Transactional
    public List<RecommendationDTO> generateRecommendations(UUID teamId) {
        log.info("Generating AI recommendations for team: {}", teamId);

        Team team = teamRepository.findById(teamId).orElseThrow();

        String systemPrompt = getSystemPrompt();
        String userPrompt = buildTeamAnalysisPrompt(team);

        AIRequest request = AIRequest.builder()
                .systemPrompt(systemPrompt)
                .userPrompt(userPrompt)
                .temperature(0.7)
                .maxTokens(2000)
                .responseFormat(ResponseFormat.JSON)
                .build();

        AIResponse response = aiClient.generateCompletion(request);
        List<Recommendation> recommendations = parseAIRecommendations(response.getContent(), team);

        recommendations.forEach(rec -> {
            rec.setTeam(team);
            rec.setStatus(RecommendationStatus.PENDING);
        });

        recommendationRepository.saveAll(recommendations);

        return recommendations.stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<RecommendationDTO> getTeamRecommendations(UUID teamId) {
        return recommendationRepository.findByTeamId(teamId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    private String getSystemPrompt() {
        return """
            You are an expert in team building and HR analytics.
            Analyze teams using DISC, Belbin Team Roles, and Generational Differences methodologies.

            Your task: provide specific, actionable recommendations.

            Recommendation types:
            1. TEAM_COMPOSITION - recommendations for hiring new team members
            2. MOTIVATION_STRATEGY - motivation strategies for existing members
            3. COMMUNICATION - improving team communication
            4. CONFLICT_RESOLUTION - preventing and resolving conflicts
            5. DEVELOPMENT_PLAN - team and individual development plans

            Response format - JSON array:
            [
              {
                "type": "TEAM_COMPOSITION",
                "title": "Brief title (max 60 chars)",
                "description": "Detailed description of problem and solution (2-3 paragraphs)",
                "priority": "HIGH",
                "actionItems": ["Specific action 1", "Specific action 2"]
              }
            ]

            Priorities: CRITICAL, HIGH, MEDIUM, LOW

            Rules:
            - Provide 5-10 recommendations of different types
            - Be specific - name specific DISC types, roles
            - Explain "why" - why the problem arose
            - Give actionable steps - what exactly to do
            - Use data - reference percentages in the team
            """;
    }

    private String buildTeamAnalysisPrompt(Team team) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("Analyze this team and provide recommendations:\n\n");
        prompt.append(String.format("Team: %s\n", team.getName()));
        prompt.append(String.format("Size: %d members\n\n", team.getMembers().size()));

        Map<String, Double> discBalance = calculateDISCBalance(team);
        prompt.append("DISC distribution:\n");
        discBalance.forEach((dimension, percentage) ->
            prompt.append(String.format("- %s: %.0f%%\n", dimension, percentage * 100))
        );
        prompt.append("\n");

        prompt.append("Belbin roles:\n");
        team.getMembers().forEach(member ->
            prompt.append(String.format("- %s: %s\n",
                member.getProfile().getName(),
                member.getProfile().getPrimaryBelbinRole()))
        );

        prompt.append("\nProvide recommendations in JSON format.");
        return prompt.toString();
    }

    private Map<String, Double> calculateDISCBalance(Team team) {
        double avgD = team.getMembers().stream()
            .mapToInt(m -> m.getProfile().getDiscDominance())
            .average().orElse(0) / 100.0;

        double avgI = team.getMembers().stream()
            .mapToInt(m -> m.getProfile().getDiscInfluence())
            .average().orElse(0) / 100.0;

        double avgS = team.getMembers().stream()
            .mapToInt(m -> m.getProfile().getDiscSteadiness())
            .average().orElse(0) / 100.0;

        double avgC = team.getMembers().stream()
            .mapToInt(m -> m.getProfile().getDiscConscientiousness())
            .average().orElse(0) / 100.0;

        return Map.of("D", avgD, "I", avgI, "S", avgS, "C", avgC);
    }

    private List<Recommendation> parseAIRecommendations(String jsonResponse, Team team) {
        try {
            List<Map<String, Object>> rawRecs = objectMapper.readValue(
                jsonResponse, new TypeReference<List<Map<String, Object>>>() {});

            return rawRecs.stream()
                .map(raw -> {
                    Recommendation rec = new Recommendation();
                    rec.setType(RecommendationType.valueOf((String) raw.get("type")));
                    rec.setTitle((String) raw.get("title"));
                    rec.setDescription((String) raw.get("description"));
                    rec.setPriority(Priority.valueOf((String) raw.get("priority")));
                    rec.setActionItems((List<String>) raw.get("actionItems"));
                    rec.setConfidenceScore(BigDecimal.valueOf(80));
                    return rec;
                })
                .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Failed to parse AI recommendations", e);
            return List.of();
        }
    }

    private RecommendationDTO toDTO(Recommendation rec) {
        return RecommendationDTO.builder()
                .id(rec.getId())
                .teamId(rec.getTeam().getId())
                .type(rec.getType())
                .title(rec.getTitle())
                .description(rec.getDescription())
                .priority(rec.getPriority())
                .confidenceScore(rec.getConfidenceScore())
                .status(rec.getStatus())
                .actionItems(rec.getActionItems())
                .suggestedProfile(rec.getSuggestedProfile())
                .build();
    }
}
