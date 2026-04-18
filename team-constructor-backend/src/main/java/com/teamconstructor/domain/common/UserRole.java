package com.teamconstructor.domain.common;

public enum UserRole {
    MANAGER,    // Руководитель - создает команды, управляет сотрудниками
    EMPLOYEE,   // Сотрудник - видит свою команду и результаты тестирования
    HR,         // HR - дополнительная роль
    ADMIN       // Администратор - полный доступ
}
