package com.teamconstructor.dto.team;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class TeamDTO {
    private UUID id;
    private String name;
    private String description;
    private UUID managerId;
    private String managerName;
    private BigDecimal balanceScore;
    private List<TeamMemberDTO> members;
    private int memberCount;
}
