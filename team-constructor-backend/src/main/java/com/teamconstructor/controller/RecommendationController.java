package com.teamconstructor.controller;

import com.teamconstructor.dto.recommendation.RecommendationDTO;
import com.teamconstructor.service.AIRecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final AIRecommendationService aiRecommendationService;

    @PostMapping("/generate")
    public ResponseEntity<List<RecommendationDTO>> generateRecommendations(@RequestParam UUID teamId) {
        return ResponseEntity.ok(aiRecommendationService.generateRecommendations(teamId));
    }

    @GetMapping
    public ResponseEntity<List<RecommendationDTO>> getTeamRecommendations(@RequestParam UUID teamId) {
        return ResponseEntity.ok(aiRecommendationService.getTeamRecommendations(teamId));
    }
}
