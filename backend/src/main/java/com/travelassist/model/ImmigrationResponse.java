package com.travelassist.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ImmigrationResponse {
    private List<ImmigrationRule> rules;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ImmigrationRule {
        private String country;
        private String countryName;
        private String requirement;
        private String type;
        private String details;
        private String warning;
    }
}

