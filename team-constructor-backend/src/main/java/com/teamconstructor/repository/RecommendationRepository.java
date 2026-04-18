package com.teamconstructor.repository;

import com.teamconstructor.domain.common.RecommendationStatus;
import com.teamconstructor.domain.recommendation.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface RecommendationRepository extends JpaRepository<Recommendation, UUID> {
    List<Recommendation> findByTeamId(UUID teamId);
    List<Recommendation> findByTeamIdAndStatus(UUID teamId, RecommendationStatus status);
    long countByTeamIdAndStatus(UUID teamId, RecommendationStatus status);
}
