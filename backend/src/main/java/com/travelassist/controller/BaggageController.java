package com.travelassist.controller;

import com.travelassist.model.BaggageRequest;
import com.travelassist.model.BaggageResponse;
import com.travelassist.service.BaggageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/baggage")
public class BaggageController {
    
    @Autowired
    private BaggageService baggageService;
    
    @PostMapping("/check")
    public ResponseEntity<BaggageResponse> checkBaggage(@RequestBody BaggageRequest request) {
        BaggageResponse response = baggageService.checkBaggageHandling(request);
        return ResponseEntity.ok(response);
    }
}

