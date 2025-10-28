package com.travelassist.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TravelSegment {
    private String from;
    private String to;
    private boolean isTransit;
}

