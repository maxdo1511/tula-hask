package com.teamconstructor.service;

import com.teamconstructor.domain.common.*;
import com.teamconstructor.domain.profile.Profile;
import com.teamconstructor.domain.team.Team;
import com.teamconstructor.domain.team.TeamMember;
import com.teamconstructor.domain.user.User;
import com.teamconstructor.dto.profile.ProfileDTO;
import com.teamconstructor.dto.team.TeamDTO;
import com.teamconstructor.dto.team.TeamMemberDTO;
import com.teamconstructor.repository.ProfileRepository;
import com.teamconstructor.repository.TeamMemberRepository;
import com.teamconstructor.security.SecurityUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final SecurityUtils securityUtils;
    private final ProfileRepository profileRepository;
    private final TeamMemberRepository teamMemberRepository;

    /**
     * Получить профиль текущего сотрудника
     */
    public ProfileDTO getMyProfile() {
        User currentUser = securityUtils.getCurrentUser();

        if (currentUser.getRole() != UserRole.EMPLOYEE) {
            throw new RuntimeException("Only employees can access this endpoint");
        }

        // Найти профиль сотрудника (один профиль на сотрудника)
        Profile profile = profileRepository.findByUserId(currentUser.getId())
                .stream()
                .findFirst()
                .orElse(null);

        if (profile == null) {
            // Если профиля нет, возвращаем пустой объект
            return ProfileDTO.builder()
                    .id(null)
                    .name(currentUser.getFirstName() + " " + currentUser.getLastName())
                    .build();
        }

        return toDTO(profile);
    }

    /**
     * Обновить профиль сотрудника (результаты тестирования)
     */
    @Transactional
    public ProfileDTO updateMyProfile(Map<String, Object> profileData) {
        User currentUser = securityUtils.getCurrentUser();

        if (currentUser.getRole() != UserRole.EMPLOYEE) {
            throw new RuntimeException("Only employees can update their profile");
        }

        // Найти существующий профиль или создать новый
        Profile profile = profileRepository.findByUserId(currentUser.getId())
                .stream()
                .findFirst()
                .orElse(Profile.builder()
                        .user(currentUser)
                        .name(currentUser.getFirstName() + " " + currentUser.getLastName())
                        .assessmentDate(LocalDateTime.now())
                        .build());

        // Обновить DISC профиль
        if (profileData.containsKey("discDominance")) {
            profile.setDiscDominance((Integer) profileData.get("discDominance"));
        }
        if (profileData.containsKey("discInfluence")) {
            profile.setDiscInfluence((Integer) profileData.get("discInfluence"));
        }
        if (profileData.containsKey("discSteadiness")) {
            profile.setDiscSteadiness((Integer) profileData.get("discSteadiness"));
        }
        if (profileData.containsKey("discConscientiousness")) {
            profile.setDiscConscientiousness((Integer) profileData.get("discConscientiousness"));
        }

        // Рассчитать primary DISC type
        if (profile.getDiscDominance() != null) {
            profile.setDiscPrimaryType(calculatePrimaryDISC(
                    profile.getDiscDominance(),
                    profile.getDiscInfluence(),
                    profile.getDiscSteadiness(),
                    profile.getDiscConscientiousness()
            ));
        }

        // Обновить Belbin роли
        if (profileData.containsKey("primaryBelbinRole")) {
            profile.setPrimaryBelbinRole(BelbinRole.valueOf((String) profileData.get("primaryBelbinRole")));
        }
        if (profileData.containsKey("secondaryBelbinRole")) {
            profile.setSecondaryBelbinRole(BelbinRole.valueOf((String) profileData.get("secondaryBelbinRole")));
        }

        // Обновить мотивацию
        if (profileData.containsKey("motivationType")) {
            profile.setMotivationType(MotivationType.valueOf((String) profileData.get("motivationType")));
        }
        if (profileData.containsKey("autonomyScore")) {
            profile.setAutonomyScore((Integer) profileData.get("autonomyScore"));
        }
        if (profileData.containsKey("achievementScore")) {
            profile.setAchievementScore((Integer) profileData.get("achievementScore"));
        }
        if (profileData.containsKey("affiliationScore")) {
            profile.setAffiliationScore((Integer) profileData.get("affiliationScore"));
        }
        if (profileData.containsKey("recognitionScore")) {
            profile.setRecognitionScore((Integer) profileData.get("recognitionScore"));
        }

        // Обновить поколение
        if (profileData.containsKey("generation")) {
            profile.setGeneration(Generation.valueOf((String) profileData.get("generation")));
        }
        if (profileData.containsKey("birthYear")) {
            profile.setBirthYear((Integer) profileData.get("birthYear"));
        }

        profile.setAssessmentDate(LocalDateTime.now());
        profile = profileRepository.save(profile);

        return toDTO(profile);
    }

    /**
     * Получить команду сотрудника
     */
    public TeamDTO getMyTeam() {
        User currentUser = securityUtils.getCurrentUser();

        if (currentUser.getRole() != UserRole.EMPLOYEE) {
            throw new RuntimeException("Only employees can access this endpoint");
        }

        // Найти профиль сотрудника
        Profile myProfile = profileRepository.findByUserId(currentUser.getId())
                .stream()
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Profile not found. Please complete your assessment first."));

        // Найти команду, в которой состоит сотрудник
        TeamMember teamMember = teamMemberRepository.findByProfileId(myProfile.getId())
                .stream()
                .findFirst()
                .orElseThrow(() -> new RuntimeException("You are not assigned to any team yet"));

        Team team = teamMember.getTeam();

        return TeamDTO.builder()
                .id(team.getId())
                .name(team.getName())
                .description(team.getDescription())
                .balanceScore(team.getBalanceScore())
                .members(team.getMembers().stream()
                        .map(this::toMemberDTO)
                        .collect(Collectors.toList()))
                .build();
    }

    /**
     * Получить статус прохождения тестирования
     */
    public Map<String, Object> getTestingStatus() {
        User currentUser = securityUtils.getCurrentUser();

        Map<String, Object> status = new HashMap<>();
        status.put("userId", currentUser.getId());
        status.put("userName", currentUser.getFirstName() + " " + currentUser.getLastName());

        Profile profile = profileRepository.findByUserId(currentUser.getId())
                .stream()
                .findFirst()
                .orElse(null);

        if (profile == null) {
            status.put("completed", false);
            status.put("progress", 0);
            status.put("message", "Тестирование не начато");
        } else {
            int completedSections = 0;
            int totalSections = 4; // DISC, Belbin, Motivation, Generation

            // Проверка DISC
            if (profile.getDiscDominance() != null && profile.getDiscInfluence() != null &&
                profile.getDiscSteadiness() != null && profile.getDiscConscientiousness() != null) {
                completedSections++;
            }

            // Проверка Belbin
            if (profile.getPrimaryBelbinRole() != null) {
                completedSections++;
            }

            // Проверка Motivation
            if (profile.getMotivationType() != null) {
                completedSections++;
            }

            // Проверка Generation
            if (profile.getGeneration() != null && profile.getBirthYear() != null) {
                completedSections++;
            }

            int progress = (completedSections * 100) / totalSections;
            status.put("completed", completedSections == totalSections);
            status.put("progress", progress);
            status.put("completedSections", completedSections);
            status.put("totalSections", totalSections);
            status.put("assessmentDate", profile.getAssessmentDate());

            if (completedSections == totalSections) {
                status.put("message", "Тестирование завершено");
            } else {
                status.put("message", "Тестирование в процессе: " + completedSections + "/" + totalSections + " разделов");
            }
        }

        return status;
    }

    private DISCType calculatePrimaryDISC(Integer d, Integer i, Integer s, Integer c) {
        if (d == null || i == null || s == null || c == null) {
            return null;
        }

        int max = Math.max(Math.max(d, i), Math.max(s, c));

        if (d == max) return DISCType.D;
        if (i == max) return DISCType.I;
        if (s == max) return DISCType.S;
        if (c == max) return DISCType.C;

        return DISCType.D; // Default
    }

    private ProfileDTO toDTO(Profile profile) {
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
                .autonomyScore(profile.getAutonomyScore())
                .achievementScore(profile.getAchievementScore())
                .affiliationScore(profile.getAffiliationScore())
                .recognitionScore(profile.getRecognitionScore())
                .generation(profile.getGeneration())
                .birthYear(profile.getBirthYear())
                .assessmentDate(profile.getAssessmentDate())
                .build();
    }

    private TeamMemberDTO toMemberDTO(TeamMember member) {
        Profile profile = member.getProfile();
        return TeamMemberDTO.builder()
                .id(member.getId())
                .name(profile.getName())
                .roleInTeam(member.getRoleInTeam())
                .profile(toDTO(profile))
                .joinedAt(member.getJoinedAt())
                .build();
    }
}
