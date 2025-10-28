package com.travelassist.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BaggageRequest {
    private List<Flight> flights;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Flight {
        private String from;
        private String to;
        private String airline;
        private String flightNumber;
    }
}

