package com.teamconstructor.service;

import com.teamconstructor.domain.profile.Profile;
import com.teamconstructor.domain.team.*;
import com.teamconstructor.domain.user.User;
import com.teamconstructor.dto.profile.ProfileDTO;
import com.teamconstructor.dto.team.*;
import com.teamconstructor.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TeamService {

    private final TeamRepository teamRepository;
    private final TeamMemberRepository teamMemberRepository;
    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;

    @Transactional
    public TeamDTO createTeam(CreateTeamRequest request, UUID managerId) {
        User manager = userRepository.findById(managerId).orElseThrow();

        Team team = Team.builder()
                .name(request.getName())
                .description(request.getDescription())
                .manager(manager)
                .balanceScore(BigDecimal.ZERO)
                .build();

        team = teamRepository.save(team);
        return toDTO(team);
    }

    public List<TeamDTO> getMyTeams(UUID managerId) {
        return teamRepository.findByManagerId(managerId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public TeamDTO getTeam(UUID teamId) {
        Team team = teamRepository.findById(teamId).orElseThrow();
        return toDTOWithMembers(team);
    }

    @Transactional
    public TeamDTO addMember(UUID teamId, AddMemberRequest request) {
        Team team = teamRepository.findById(teamId).orElseThrow();
        Profile profile = profileRepository.findById(request.getProfileId()).orElseThrow();

        TeamMember member = TeamMember.builder()
                .team(team)
                .profile(profile)
                .roleInTeam(request.getRoleInTeam())
                .build();

        team.addMember(member);
        teamMemberRepository.save(member);

        return toDTOWithMembers(team);
    }

    @Transactional
    public void removeMember(UUID teamId, UUID memberId) {
        TeamMember member = teamMemberRepository.findById(memberId).orElseThrow();
        teamMemberRepository.delete(member);
    }

    private TeamDTO toDTO(Team team) {
        return TeamDTO.builder()
                .id(team.getId())
                .name(team.getName())
                .description(team.getDescription())
                .managerId(team.getManager().getId())
                .managerName(team.getManager().getFullName())
                .balanceScore(team.getBalanceScore())
                .memberCount(team.getMembers().size())
                .build();
    }

    private TeamDTO toDTOWithMembers(Team team) {
        TeamDTO dto = toDTO(team);
        dto.setMembers(team.getMembers().stream()
                .map(this::toMemberDTO)
                .collect(Collectors.toList()));
        return dto;
    }

    private TeamMemberDTO toMemberDTO(TeamMember member) {
        return TeamMemberDTO.builder()
                .id(member.getId())
                .profile(toProfileDTO(member.getProfile()))
                .roleInTeam(member.getRoleInTeam())
                .build();
    }

    private ProfileDTO toProfileDTO(Profile profile) {
        return ProfileDTO.builder()
                .id(profile.getId())
                .name(profile.getName())
                .discDominance(profile.getDiscDominance())
                .discInfluence(profile.getDiscInfluence())
                .discSteadiness(profile.getDiscSteadiness())
                .discConscientiousness(profile.getDiscConscientiousness())
                .discPrimaryType(profile.getDiscPrimaryType())
                .primaryBelbinRole(profile.getPrimaryBelbinRole())
                .secondaryBelbinRole(profile.getSecondaryBelbinRole())
                .motivationType(profile.getMotivationType())
                .generation(profile.getGeneration())
                .birthYear(profile.getBirthYear())
                .build();
    }
}
