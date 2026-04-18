package com.teamconstructor.dto.user;

import com.teamconstructor.domain.common.UserRole;
import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class UserDTO {
    private UUID id;
    private String email;
    private String firstName;
    private String lastName;
    private UserRole role;
}
