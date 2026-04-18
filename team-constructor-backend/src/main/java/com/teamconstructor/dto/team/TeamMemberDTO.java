package com.teamconstructor.dto.team;

import com.teamconstructor.dto.profile.ProfileDTO;
import lombok.Builder;
import lombok.Data;
import java.util.UUID;

@Data
@Builder
public class TeamMemberDTO {
    private UUID id;
    private ProfileDTO profile;
    private String roleInTeam;
}
