package com.teamconstructor.ai;

public interface AIClient {
    AIResponse generateCompletion(AIRequest request);
    boolean isAvailable();
    String getProviderName();
}
