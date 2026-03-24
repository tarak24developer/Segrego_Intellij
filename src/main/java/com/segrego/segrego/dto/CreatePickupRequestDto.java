package com.segrego.segrego.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreatePickupRequestDto {

    @NotBlank
    private String location;
}
