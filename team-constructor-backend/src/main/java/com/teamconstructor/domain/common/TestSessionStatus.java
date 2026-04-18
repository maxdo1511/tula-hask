package com.teamconstructor.domain.common;

public enum TestSessionStatus {
    IN_PROGRESS,  // Тест в процессе прохождения
    COMPLETED,    // Тест завершен
    ABANDONED     // Тест заброшен (не завершен более 30 дней)
}
