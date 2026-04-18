package com.teamconstructor.controller;

import com.teamconstructor.domain.common.UserRole;
import com.teamconstructor.dto.team.*;
import com.teamconstructor.security.JwtUtil;
import com.teamconstructor.security.SecurityUtils;
import com.teamconstructor.service.TeamService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

/**
 * Контроллер для управления командами
 * Доступен только руководителям (MANAGER) и администраторам (ADMIN)
 */
@RestController
@RequestMapping("/api/teams")
@RequiredArgsConstructor
public class TeamController {

    private final TeamService teamService;
    private final JwtUtil jwtUtil;
    private final SecurityUtils securityUtils;

    /**
     * Создать команду (только для руководителей)
     */
    @PostMapping
    public ResponseEntity<TeamDTO> createTeam(
            @Valid @RequestBody CreateTeamRequest request,
            @RequestHeader("Authorization") String authHeader) {
        checkManagerAccess();
        UUID managerId = extractUserIdFromToken(authHeader);
        return ResponseEntity.ok(teamService.createTeam(request, managerId));
    }

    @GetMapping
    public ResponseEntity<List<TeamDTO>> getMyTeams(@RequestHeader("Authorization") String authHeader) {
        UUID managerId = extractUserIdFromToken(authHeader);
        return ResponseEntity.ok(teamService.getMyTeams(managerId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeamDTO> getTeam(@PathVariable UUID id) {
        return ResponseEntity.ok(teamService.getTeam(id));
    }

    /**
     * Добавить участника в команду (только для руководителей)
     */
    @PostMapping("/{id}/members")
    public ResponseEntity<TeamDTO> addMember(
            @PathVariable UUID id,
            @Valid @RequestBody AddMemberRequest request) {
        checkManagerAccess();
        return ResponseEntity.ok(teamService.addMember(id, request));
    }

    /**
     * Удалить участника из команды (только для руководителей)
     */
    @DeleteMapping("/{teamId}/members/{memberId}")
    public ResponseEntity<Void> removeMember(@PathVariable UUID teamId, @PathVariable UUID memberId) {
        checkManagerAccess();
        teamService.removeMember(teamId, memberId);
        return ResponseEntity.ok().build();
    }

    /**
     * Проверка доступа для руководителей
     */
    private void checkManagerAccess() {
        UserRole role = securityUtils.getCurrentUser().getRole();
        if (role != UserRole.MANAGER && role != UserRole.ADMIN) {
            throw new RuntimeException("Access denied. Only managers can perform this action.");
        }
    }

    private UUID extractUserIdFromToken(String authHeader) {
        String token = authHeader.substring(7);
        return jwtUtil.getUserIdFromToken(token);
    }
}
