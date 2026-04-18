package com.teamconstructor.dto.team;

import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.util.UUID;

@Data
public class AddMemberRequest {
    @NotNull(message = "Profile ID is required")
    private UUID profileId;

    private String roleInTeam;
}
