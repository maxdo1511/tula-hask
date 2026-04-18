package com.teamconstructor.repository;

import com.teamconstructor.domain.team.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TeamRepository extends JpaRepository<Team, UUID> {
    List<Team> findByManagerId(UUID managerId);

    @Query("SELECT t FROM Team t LEFT JOIN FETCH t.members tm LEFT JOIN FETCH tm.profile WHERE t.id = :teamId")
    Team findByIdWithMembers(UUID teamId);
}
