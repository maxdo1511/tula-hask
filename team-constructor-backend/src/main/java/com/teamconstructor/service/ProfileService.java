package com.teamconstructor.service;

import com.teamconstructor.domain.profile.Profile;
import com.teamconstructor.domain.user.User;
import com.teamconstructor.dto.profile.*;
import com.teamconstructor.repository.*;
import com.teamconstructor.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;

    @Transactional
    public ProfileDTO createProfile(CreateProfileRequest request, UUID userId) {
        User user = userRepository.findById(userId).orElseThrow();

        Profile profile = Profile.builder()
                .user(user)
                .name(request.getName())
                .discDominance(request.getDiscDominance())
                .discInfluence(request.getDiscInfluence())
                .discSteadiness(request.getDiscSteadiness())
                .discConscientiousness(request.getDiscConscientiousness())
                .discPrimaryType(request.getDiscPrimaryType())
                .primaryBelbinRole(request.getPrimaryBelbinRole())
                .secondaryBelbinRole(request.getSecondaryBelbinRole())
                .motivationType(request.getMotivationType())
                .autonomyScore(request.getAutonomyScore())
                .achievementScore(request.getAchievementScore())
                .affiliationScore(request.getAffiliationScore())
                .recognitionScore(request.getRecognitionScore())
                .generation(request.getGeneration())
                .birthYear(request.getBirthYear())
                .assessmentDate(LocalDateTime.now())
                .build();

        profile = profileRepository.save(profile);

        return toDTO(profile);
    }

    public List<ProfileDTO> getMyProfiles(UUID userId) {
        return profileRepository.findByUserId(userId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<ProfileDTO> getAllProfiles() {
        return profileRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public ProfileDTO getProfile(UUID profileId) {
        Profile profile = profileRepository.findById(profileId).orElseThrow();
        return toDTO(profile);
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
                .build();
    }
}
