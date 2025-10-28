package com.travelassist.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BaggageResponse {
    private List<BaggageSegment> segments;
    private String overallSummary;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class BaggageSegment {
        private String from;
        private String to;
        private boolean needsPickup;
        private String reason;
        private String recommendation;
    }
}

