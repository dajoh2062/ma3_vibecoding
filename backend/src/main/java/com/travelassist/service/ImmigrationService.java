package com.travelassist.service;

import com.travelassist.model.ImmigrationRequest;
import com.travelassist.model.ImmigrationResponse;
import com.travelassist.model.ImmigrationResponse.ImmigrationRule;
import com.travelassist.model.TravelSegment;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class ImmigrationService {
    
    // Country code to name mapping
    private final Map<String, String> countryNames = new HashMap<>();
    
    // Visa-free countries for different nationalities
    private final Map<String, Set<String>> visaFreeCountries = new HashMap<>();
    
    // Countries requiring visa on arrival
    private final Map<String, Set<String>> visaOnArrivalCountries = new HashMap<>();
    
    public ImmigrationService() {
        initializeCountryData();
    }
    
    private void initializeCountryData() {
        // Initialize country names
        countryNames.put("US", "United States");
        countryNames.put("UK", "United Kingdom");
        countryNames.put("FR", "France");
        countryNames.put("DE", "Germany");
        countryNames.put("JP", "Japan");
        countryNames.put("CN", "China");
        countryNames.put("IN", "India");
        countryNames.put("SG", "Singapore");
        countryNames.put("AE", "United Arab Emirates");
        countryNames.put("CA", "Canada");
        countryNames.put("AU", "Australia");
        countryNames.put("NZ", "New Zealand");
        countryNames.put("TH", "Thailand");
        countryNames.put("MY", "Malaysia");
        countryNames.put("KR", "South Korea");
        countryNames.put("ES", "Spain");
        countryNames.put("IT", "Italy");
        countryNames.put("NL", "Netherlands");
        countryNames.put("TR", "Turkey");
        countryNames.put("MX", "Mexico");
        
        // Initialize visa-free countries for US passport holders
        Set<String> usVisaFree = new HashSet<>(Arrays.asList(
            "UK", "FR", "DE", "JP", "SG", "CA", "AU", "NZ", "MY", "KR", 
            "ES", "IT", "NL", "MX"
        ));
        visaFreeCountries.put("US", usVisaFree);
        
        // Initialize visa-free countries for UK passport holders
        Set<String> ukVisaFree = new HashSet<>(Arrays.asList(
            "US", "FR", "DE", "JP", "SG", "CA", "AU", "NZ", "MY", "KR",
            "ES", "IT", "NL", "MX"
        ));
        visaFreeCountries.put("UK", ukVisaFree);
        
        // Initialize visa-free countries for Indian passport holders
        Set<String> inVisaFree = new HashSet<>(Arrays.asList(
            "SG", "MY", "TH"
        ));
        visaFreeCountries.put("IN", inVisaFree);
        
        // Visa on arrival for Indian passport holders
        Set<String> inVisaOnArrival = new HashSet<>(Arrays.asList(
            "AE", "TR", "MX"
        ));
        visaOnArrivalCountries.put("IN", inVisaOnArrival);
        
        // Visa on arrival for Chinese passport holders
        Set<String> cnVisaOnArrival = new HashSet<>(Arrays.asList(
            "TH", "TR"
        ));
        visaOnArrivalCountries.put("CN", cnVisaOnArrival);
    }
    
    public ImmigrationResponse checkImmigrationRules(ImmigrationRequest request) {
        List<ImmigrationRule> rules = new ArrayList<>();
        String nationality = request.getNationality();
        
        // Get unique countries that will be visited or transited through
        Set<String> visitedCountries = new HashSet<>();
        for (TravelSegment segment : request.getSegments()) {
            visitedCountries.add(segment.getTo());
        }
        
        // Check requirements for each country
        for (TravelSegment segment : request.getSegments()) {
            String country = segment.getTo();
            String countryName = countryNames.getOrDefault(country, country);
            
            if (country.equals(nationality)) {
                rules.add(new ImmigrationRule(
                    country,
                    countryName,
                    "No visa required",
                    segment.isTransit() ? "transit" : "destination",
                    "You are a citizen of this country",
                    null
                ));
            } else if (isVisaFree(nationality, country)) {
                String warning = null;
                if (segment.isTransit()) {
                    warning = "Even for transit, you may need to go through immigration. Check with your airline.";
                }
                
                rules.add(new ImmigrationRule(
                    country,
                    countryName,
                    "Visa-free entry",
                    segment.isTransit() ? "transit" : "destination",
                    "Your nationality enjoys visa-free access to this country. Typical stay: 30-90 days.",
                    warning
                ));
            } else if (isVisaOnArrival(nationality, country)) {
                rules.add(new ImmigrationRule(
                    country,
                    countryName,
                    "Visa on arrival available",
                    segment.isTransit() ? "transit" : "destination",
                    "You can obtain a visa upon arrival. Ensure you have necessary documents (return ticket, proof of accommodation, sufficient funds).",
                    "Processing may take time. Arrive early."
                ));
            } else {
                rules.add(new ImmigrationRule(
                    country,
                    countryName,
                    "Visa required in advance",
                    segment.isTransit() ? "transit" : "destination",
                    "You must obtain a visa before traveling. Apply at the embassy/consulate or check for e-visa options.",
                    segment.isTransit() ? "Transit visa may be required even for short layovers!" : "Apply well in advance of your travel date."
                ));
            }
        }
        
        return new ImmigrationResponse(rules);
    }
    
    private boolean isVisaFree(String nationality, String country) {
        Set<String> visaFree = visaFreeCountries.getOrDefault(nationality, new HashSet<>());
        return visaFree.contains(country);
    }
    
    private boolean isVisaOnArrival(String nationality, String country) {
        Set<String> visaOnArrival = visaOnArrivalCountries.getOrDefault(nationality, new HashSet<>());
        return visaOnArrival.contains(country);
    }
    
    public List<Country> getAllCountries() {
        List<Country> countries = new ArrayList<>();
        for (Map.Entry<String, String> entry : countryNames.entrySet()) {
            countries.add(new Country(entry.getKey(), entry.getValue()));
        }
        countries.sort(Comparator.comparing(Country::getName));
        return countries;
    }
    
    @lombok.Data
    @lombok.AllArgsConstructor
    @lombok.NoArgsConstructor
    public static class Country {
        private String code;
        private String name;
    }
}

