package com.teamconstructor.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Data
@Configuration
@ConfigurationProperties(prefix = "ai")
public class AIProperties {
    private String provider;
    private List<String> fallbackProviders;
    private OpenAIConfig openai;
    private ClaudeConfig claude;
    private RateLimitConfig rateLimit;
    private CacheConfig cache;

    @Data
    public static class OpenAIConfig {
        private String apiKey;
        private String baseUrl;
        private String model;
        private Double temperature;
        private Integer maxTokens;
        private Long timeout;
    }

    @Data
    public static class ClaudeConfig {
        private String apiKey;
        private String baseUrl;
        private String model;
        private Double temperature;
        private Integer maxTokens;
        private Long timeout;
    }

    @Data
    public static class RateLimitConfig {
        private boolean enabled;
        private int maxRequestsPerMinute;
        private int maxRequestsPerHour;
    }

    @Data
    public static class CacheConfig {
        private boolean enabled;
        private long ttl;
    }
}
