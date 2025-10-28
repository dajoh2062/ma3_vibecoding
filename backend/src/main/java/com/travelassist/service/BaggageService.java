package com.travelassist.service;

import com.travelassist.model.BaggageRequest;
import com.travelassist.model.BaggageResponse;
import com.travelassist.model.BaggageRequest.Flight;
import com.travelassist.model.BaggageResponse.BaggageSegment;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class BaggageService {
    
    // Countries that generally require baggage pickup for customs/immigration
    private final Set<String> baggagePickupCountries = new HashSet<>(Arrays.asList(
        "US", "CA", "AU", "NZ", "CN", "IN"
    ));
    
    // Major airline alliances
    private final Map<String, Set<String>> airlineAlliances = new HashMap<>();
    
    public BaggageService() {
        initializeAirlineData();
    }
    
    private void initializeAirlineData() {
        // Star Alliance
        Set<String> starAlliance = new HashSet<>(Arrays.asList(
            "UA", "LH", "AC", "NH", "SQ", "TK", "AI", "OS", "SN", "CA"
        ));
        
        // SkyTeam
        Set<String> skyTeam = new HashSet<>(Arrays.asList(
            "DL", "AF", "KL", "AM", "AZ", "CZ", "KE", "SU", "VS"
        ));
        
        // Oneworld
        Set<String> oneworld = new HashSet<>(Arrays.asList(
            "AA", "BA", "CX", "JL", "QF", "QR", "IB", "AY", "MH", "UL"
        ));
        
        for (String airline : starAlliance) {
            airlineAlliances.put(airline, starAlliance);
        }
        for (String airline : skyTeam) {
            airlineAlliances.put(airline, skyTeam);
        }
        for (String airline : oneworld) {
            airlineAlliances.put(airline, oneworld);
        }
    }
    
    public BaggageResponse checkBaggageHandling(BaggageRequest request) {
        List<BaggageSegment> segments = new ArrayList<>();
        List<Flight> flights = request.getFlights();
        
        boolean anyPickupRequired = false;
        
        for (int i = 0; i < flights.size() - 1; i++) {
            Flight currentFlight = flights.get(i);
            Flight nextFlight = flights.get(i + 1);
            
            String transitCountry = currentFlight.getTo();
            boolean needsPickup = false;
            String reason = "";
            String recommendation = "";
            
            // Check if airlines are the same or in same alliance
            boolean sameAirline = currentFlight.getAirline().equalsIgnoreCase(nextFlight.getAirline());
            boolean sameAlliance = areInSameAlliance(currentFlight.getAirline(), nextFlight.getAirline());
            
            // Rule 1: US, Canada, Australia, New Zealand, China, India typically require pickup
            if (baggagePickupCountries.contains(transitCountry)) {
                needsPickup = true;
                reason = "This country requires passengers to collect baggage and clear customs/immigration during transit.";
                recommendation = "Plan for extra time (minimum 2-3 hours) to collect baggage, clear customs, and re-check.";
            }
            // Rule 2: Different airlines not in alliance
            else if (!sameAirline && !sameAlliance) {
                needsPickup = true;
                reason = "Different airlines that are not in the same alliance. Separate tickets require baggage pickup.";
                recommendation = "Confirm with airlines. You'll likely need to collect and re-check baggage.";
            }
            // Rule 3: Same airline or alliance, no special country rules
            else if (sameAirline || sameAlliance) {
                needsPickup = false;
                reason = sameAirline ? 
                    "Same airline will typically check baggage through to final destination." :
                    "Airlines in the same alliance usually offer through-check services.";
                recommendation = "Confirm at check-in that baggage is tagged to final destination. No pickup needed at transit.";
            }
            // Default case
            else {
                needsPickup = false;
                reason = "Standard international transit. Baggage should be checked through.";
                recommendation = "Verify at check-in, but typically no pickup required at this transit point.";
            }
            
            if (needsPickup) {
                anyPickupRequired = true;
            }
            
            segments.add(new BaggageSegment(
                currentFlight.getTo(),
                nextFlight.getTo(),
                needsPickup,
                reason,
                recommendation
            ));
        }
        
        String overallSummary;
        if (anyPickupRequired) {
            overallSummary = "⚠️ You will need to pick up your baggage at one or more transit points. Review each segment carefully.";
        } else {
            overallSummary = "✅ Your baggage should be checked through to your final destination. Always confirm at check-in.";
        }
        
        return new BaggageResponse(segments, overallSummary);
    }
    
    private boolean areInSameAlliance(String airline1, String airline2) {
        if (airline1 == null || airline2 == null) {
            return false;
        }
        
        String code1 = airline1.toUpperCase().trim();
        String code2 = airline2.toUpperCase().trim();
        
        Set<String> alliance1 = airlineAlliances.get(code1);
        if (alliance1 == null) {
            return false;
        }
        
        return alliance1.contains(code2);
    }
}

