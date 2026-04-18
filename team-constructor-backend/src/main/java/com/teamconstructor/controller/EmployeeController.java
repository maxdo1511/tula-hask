package com.teamconstructor.controller;

import com.teamconstructor.dto.profile.ProfileDTO;
import com.teamconstructor.dto.team.TeamDTO;
import com.teamconstructor.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Контроллер для сотрудников (EMPLOYEE роль)
 * Сотрудник может:
 * - Просматривать и редактировать свой профиль
 * - Просматривать свою команду
 * - Проходить тестирование
 */
@RestController
@RequestMapping("/api/employee")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

    /**
     * Получить мой профиль
     */
    @GetMapping("/profile")
    public ResponseEntity<ProfileDTO> getMyProfile() {
        return ResponseEntity.ok(employeeService.getMyProfile());
    }

    /**
     * Создать или обновить мой профиль
     */
    @PutMapping("/profile")
    public ResponseEntity<ProfileDTO> updateMyProfile(@RequestBody Map<String, Object> profileData) {
        return ResponseEntity.ok(employeeService.updateMyProfile(profileData));
    }

    /**
     * Получить мою команду
     */
    @GetMapping("/team")
    public ResponseEntity<TeamDTO> getMyTeam() {
        return ResponseEntity.ok(employeeService.getMyTeam());
    }

    /**
     * Получить статус прохождения тестирования
     */
    @GetMapping("/testing-status")
    public ResponseEntity<Map<String, Object>> getTestingStatus() {
        return ResponseEntity.ok(employeeService.getTestingStatus());
    }
}
