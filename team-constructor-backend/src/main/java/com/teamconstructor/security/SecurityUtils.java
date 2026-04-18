package com.teamconstructor.security;

import com.teamconstructor.domain.common.UserRole;
import com.teamconstructor.domain.user.User;
import com.teamconstructor.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SecurityUtils {

    private final UserRepository userRepository;

    /**
     * Получить текущего аутентифицированного пользователя
     */
    public User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new RuntimeException("User not authenticated");
        }

        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    /**
     * Получить ID текущего пользователя
     */
    public UUID getCurrentUserId() {
        return getCurrentUser().getId();
    }

    /**
     * Получить email текущего пользователя
     */
    public String getCurrentUserEmail() {
        return getCurrentUser().getEmail();
    }

    /**
     * Проверить, является ли текущий пользователь руководителем
     */
    public boolean isManager() {
        return getCurrentUser().getRole() == UserRole.MANAGER;
    }

    /**
     * Проверить, является ли текущий пользователь сотрудником
     */
    public boolean isEmployee() {
        return getCurrentUser().getRole() == UserRole.EMPLOYEE;
    }

    /**
     * Проверить, является ли текущий пользователь администратором
     */
    public boolean isAdmin() {
        return getCurrentUser().getRole() == UserRole.ADMIN;
    }

    /**
     * Проверить доступ к ресурсу по ID владельца
     */
    public boolean hasAccessToResource(UUID ownerId) {
        User currentUser = getCurrentUser();
        return currentUser.getId().equals(ownerId) || currentUser.getRole() == UserRole.ADMIN;
    }
}
