package com.teamconstructor.repository;

import com.teamconstructor.domain.team.TeamMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TeamMemberRepository extends JpaRepository<TeamMember, UUID> {
    List<TeamMember> findByTeamId(UUID teamId);
    void deleteByTeamIdAndProfileId(UUID teamId, UUID profileId);
}
