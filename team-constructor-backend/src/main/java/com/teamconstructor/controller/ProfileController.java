package com.teamconstructor.controller;

import com.teamconstructor.dto.profile.*;
import com.teamconstructor.security.JwtUtil;
import com.teamconstructor.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/profiles")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;
    private final JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<ProfileDTO> createProfile(
            @Valid @RequestBody CreateProfileRequest request,
            @RequestHeader("Authorization") String authHeader) {
        UUID userId = extractUserIdFromToken(authHeader);
        return ResponseEntity.ok(profileService.createProfile(request, userId));
    }

    @GetMapping("/my")
    public ResponseEntity<List<ProfileDTO>> getMyProfiles(@RequestHeader("Authorization") String authHeader) {
        UUID userId = extractUserIdFromToken(authHeader);
        return ResponseEntity.ok(profileService.getMyProfiles(userId));
    }

    @GetMapping
    public ResponseEntity<List<ProfileDTO>> getAllProfiles() {
        return ResponseEntity.ok(profileService.getAllProfiles());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProfileDTO> getProfile(@PathVariable UUID id) {
        return ResponseEntity.ok(profileService.getProfile(id));
    }

    private UUID extractUserIdFromToken(String authHeader) {
        String token = authHeader.substring(7);
        return jwtUtil.getUserIdFromToken(token);
    }
}
